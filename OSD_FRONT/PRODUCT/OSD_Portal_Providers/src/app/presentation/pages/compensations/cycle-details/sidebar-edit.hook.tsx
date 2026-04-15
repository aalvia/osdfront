import { consoleLog } from 'library-generic';
import { ProviderController } from 'library-generic-product';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
    AlertAction,
    AlertData,
    ButtonIconPosition,
    FormComponentPropsRef,
    GenericResponse,
    IconFamily,
    IFormField,
    PaletteColors,
    ResponseCodeDB,
    UUID,
} from 'shared-types';
import {
    CompensationData,
    CompensationField,
    CompensationRequest,
    CompensationStatus,
    CycleField,
    DeductionField,
    DeductionsDetailData,
    DeductionsDetailResponse,
    SidebarEditCompensationProps,
    UpdateCompensationRequest,
} from 'shared-types-product';
import {
    ButtonComponent,
    colors,
    DictionaryContext,
    FormComponent,
    getIndexField,
    IconComponent,
    useLoadingData,
    useSidebarContentHook,
} from 'ui-components';

import { CompensationAction } from '../cycles.enum';
import { useCompensationFieldsHook } from './compensation.fields';

export const useSidebarEditCompensationHook = (props: SidebarEditCompensationProps) => {
    const { alert, canEditDeductions, showToast, handleEditedData, openDeductionsModal } = props;
    const [compensationData, setCompensationData] = useState<CompensationData | null>();

    const { getLabelLanguage } = useContext(DictionaryContext);
    const {
        titleEditCompensation,
        saveChangesButton,
        resubmitButton,
        approveButton,
        resubmitConfirmTitle,
        resubmitConfirmMessage,
        approveConfirmTitle,
        approveConfirmMessage,
        approveConfirmDescription,
        toastEditCompensationTitle,
    } = getLabelLanguage('providers.compensations');

    const formRef = useRef<FormComponentPropsRef>(null);
    const {
        editCompFields: fields,
        setEditCompFields: setFields,
        editCompFieldsRef: fieldsRef,
    } = useCompensationFieldsHook();

    const handleCloseSidebar = (_?: AlertAction, data?: Record<string, any>) => {
        if (data?.action === AlertAction.confirm) {
            const id = data?.extraData?.id;
            handleEditedData(id as UUID);
        }
    };

    const sidebar = useSidebarContentHook({
        onClose: handleCloseSidebar,
    });

    const actionHandler = useLoadingData<GenericResponse>();
    const deductionsInfo = useLoadingData<DeductionsDetailResponse, DeductionsDetailData>({ dataKey: 'data' });

    const handleOpen = (data: CompensationData) => {
        setCompensationData(data);
        sidebar.onChangeDisplay(true, {
            title: titleEditCompensation,
        });
    };

    const hasEditedFields = useMemo(() => {
        return (
            fields &&
            compensationData &&
            fields.some((field) => {
                if (field.field === CompensationField.AdminNotes) {
                    return field.value?.trim() !== compensationData[field.field]?.trim();
                }
                return false;
            })
        );
    }, [compensationData, fields]);

    const canSave = useMemo(() => {
        return (
            hasEditedFields &&
            [
                CompensationStatus.Open,
                CompensationStatus.Declined,
                CompensationStatus.Submitted,
                CompensationStatus.Approved,
            ].includes(compensationData?.statusHeader)
        );
    }, [hasEditedFields, compensationData?.statusHeader]);

    const canResubmit = useMemo(() => {
        return (
            compensationData &&
            !hasEditedFields &&
            [CompensationStatus.Submitted, CompensationStatus.Approved, CompensationStatus.Declined].includes(
                compensationData.statusHeader
            ) &&
            compensationData[CompensationField.NeedAttention] === true
        );
    }, [compensationData, hasEditedFields]);

    const canApprove = useMemo(() => {
        return (
            compensationData &&
            !hasEditedFields &&
            [CompensationStatus.Submitted].includes(compensationData.statusHeader) &&
            compensationData[CompensationField.NeedAttention] === false
        );
    }, [compensationData, hasEditedFields]);

    const getAllDeductions = async () => {
        deductionsInfo.onChangeLoading(true);
        const body = {
            [CycleField.Id]: compensationData?.[CycleField.Id],
        };
        const result = await ProviderController.getAllDeductions(body);
        consoleLog('getAllDeductions', result, body);
        deductionsInfo.setData(result);
        deductionsInfo.onChangeLoading(false);
        return result;
    };

    const handleFormChange = (newFields: IFormField[]) => {
        for (const field of newFields) {
            if (field.field === CompensationField.Deductions) {
                field.value ??= 0;
            }
        }
        setFields(newFields);
    };

    const onDeductionsEdition = async (data: any = {}) => {
        alert.onChangeDisplay(false);
        // Change deductions value in the form
        const auxFields = [...fieldsRef.current];
        const indexDeductions = getIndexField(auxFields, CompensationField.Deductions);
        auxFields[indexDeductions].value = data[DeductionField.TotalAmount];
        setFields(auxFields);
    };

    const handleManageDeductions = async () => {
        const result = await getAllDeductions();
        if (result.status === ResponseCodeDB.success) {
            openDeductionsModal(result.data, compensationData?.[CompensationField.Id], onDeductionsEdition);
        } else {
            showToast({
                title: toastEditCompensationTitle,
                subtitle: result?.message,
                resultCode: result?.status ?? ResponseCodeDB.error,
            });
        }
    };

    const fillDeductionsField = () => {
        const auxFields = [...fieldsRef.current];
        const indexDeductions = getIndexField(auxFields, CompensationField.Deductions);
        auxFields[indexDeductions].config.input.icon = (
            <ButtonComponent
                isText
                className="btn-secondary btn-icon"
                onPressButton={handleManageDeductions}
                loading={deductionsInfo.loadingsRef.current.find}
                icon={`pi pi-${canEditDeductions ? 'cog' : 'eye'}`}
                container={{ padding: 0, position: 'absolute', top: '-10px', left: '-30px' }}
            />
        );
        setFields(auxFields);
    };

    const fillFormFields = () => {
        const auxFields = [...fieldsRef.current];
        for (const field of auxFields) {
            switch (field.field) {
                case CompensationField.Deductions:
                    field.value = compensationData[field.field] ?? 0;
                    break;
                case CompensationField.AdminNotes:
                    field.readonly = compensationData[CompensationField.Status] === CompensationStatus.Closed;
                    field.value = compensationData[field.field];
                    break;
                default:
                    field.value = compensationData[field.field];
            }
        }
        setFields(auxFields);
    };

    const onEditCompensation = async (
        action: CompensationAction,
        data: UpdateCompensationRequest | CompensationRequest
    ) => {
        actionHandler.onChangeLoading(true);
        let result: GenericResponse;
        switch (action) {
            case CompensationAction.Save:
                result = await ProviderController.updateCompensation(data as UpdateCompensationRequest);
                consoleLog('updateCompensation', result, data);
                break;
            case CompensationAction.Resubmit:
                result = await ProviderController.resubmitCompensation(data as CompensationRequest);
                consoleLog('resubmitCompensation', result, data);
                break;
            case CompensationAction.Approve:
                result = await ProviderController.overwriteCompensation(data as CompensationRequest);
                consoleLog('overwriteCompensation', result, data);
                break;
        }
        if (result) {
            actionHandler.setData(result);
        }
        actionHandler.onChangeLoading(false);
        showToast({
            title: toastEditCompensationTitle,
            subtitle: result?.message,
            resultCode: result?.status ?? ResponseCodeDB.error,
        });
        if (result?.status === ResponseCodeDB.success) {
            sidebar.onChangeDisplay(false, {
                action: AlertAction.confirm,
                extraData: { id: compensationData[CompensationField.Id] },
            });
        }
    };

    const handleSaveCompensation = async (action: CompensationAction) => {
        const form = formRef.current?.onPressSubmit?.();
        const indexAdminNotes = getIndexField(form.raw, CompensationField.AdminNotes);
        const data: UpdateCompensationRequest = {
            [CompensationField.Id]: compensationData[CompensationField.Id],
            [CompensationField.AdminNotes]: form.raw?.[indexAdminNotes]?.value?.trim() ?? '',
        };
        await onEditCompensation(action, data);
    };

    const handleResubmitOrApproveCompensation = async (action: CompensationAction) => {
        const data: CompensationRequest = {
            [CompensationField.Id]: compensationData[CompensationField.Id],
        };
        await onEditCompensation(action, data);
    };

    const handleEditCompensation = (action: CompensationAction) => {
        const form = formRef.current?.onPressSubmit?.();
        const indexAdminNotes = getIndexField(form.raw, CompensationField.AdminNotes);
        if (form.raw?.[indexAdminNotes]?.value?.length === 0) {
            setFields((prevFields) =>
                prevFields.map((field) =>
                    field.field === CompensationField.AdminNotes ? { ...field, dirty: true, required: true } : field
                )
            );
            return;
        }

        const tint = colors.alert as PaletteColors;
        const alertData: AlertData = {
            color: tint,
            icon: <IconComponent family={IconFamily.fontAwesome6} name="FaCircleExclamation" color={tint} size={25} />,
            extraData: {
                colorClassName: 'alert',
            },
        };
        switch (action) {
            case CompensationAction.Save:
                return handleSaveCompensation(action);
            case CompensationAction.Resubmit:
                alertData.title = resubmitConfirmTitle;
                alertData.message = resubmitConfirmMessage;
                break;
            case CompensationAction.Approve:
                alertData.title = approveConfirmTitle;
                alertData.message = approveConfirmMessage;
                alertData.subMessage = approveConfirmDescription;
                break;
        }
        alertData.extraData.action = () => handleResubmitOrApproveCompensation(action);
        alert.onChangeDisplay(true, alertData, AlertAction.confirm);
    };

    const renderCompensationForm = useMemo(() => {
        return (
            <FormComponent
                ref={formRef}
                fields={fields}
                onChangeField={handleFormChange}
                loading={actionHandler.loadingsRef.current.find}
                loadingView={actionHandler.loadingsRef.current.find}
                containerStyle={{
                    padding: '10px',
                }}
                renderBottomSubmitForm={() => (
                    <div className="mt-3 w-full flex flex-column gap-2">
                        <ButtonComponent
                            icon="pi pi-save"
                            className="btn-icon"
                            disable={!canSave}
                            textButton={saveChangesButton}
                            iconPos={ButtonIconPosition.right}
                            onPressButton={() => handleEditCompensation(CompensationAction.Save)}
                        />
                        <ButtonComponent
                            icon="pi pi-send"
                            className="btn-alert btn-icon"
                            disable={!canResubmit}
                            textButton={resubmitButton}
                            iconPos={ButtonIconPosition.right}
                            onPressButton={() => handleEditCompensation(CompensationAction.Resubmit)}
                        />
                        <ButtonComponent
                            icon="pi pi-check"
                            className="btn-success btn-icon"
                            disable={!canApprove}
                            textButton={approveButton}
                            iconPos={ButtonIconPosition.right}
                            onPressButton={() => handleEditCompensation(CompensationAction.Approve)}
                        />
                    </div>
                )}
            />
        );
    }, [
        fields,
        canSave,
        canResubmit,
        canApprove,
        saveChangesButton,
        resubmitButton,
        approveButton,
        actionHandler.loadingsRef.current.find,
    ]);

    useEffect(() => {
        if (!compensationData) return;
        fillFormFields();
    }, [compensationData]);

    useEffect(() => {
        if (!compensationData) return;
        fillDeductionsField();
    }, [canEditDeductions, compensationData, deductionsInfo.loadingsRef.current.find]);

    return {
        sidebar,
        renderCompensationForm,
        handleOpen,
    };
};
