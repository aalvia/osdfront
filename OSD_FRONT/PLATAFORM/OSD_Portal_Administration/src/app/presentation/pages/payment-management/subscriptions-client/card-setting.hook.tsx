import { Tooltip } from 'primereact/tooltip';
import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CatalogController } from 'services/catalog.controller';
import { consoleLog } from 'services/console-log.helper';
import { PaymentController } from 'services/payment.controller';
import { onCancelCreateSubscription, onCancelGetAllSubscriptions, onCancelGetPendingValues, } from 'services/payment.use-cases';
import {
    AlertAction,
    CatalogDataRequest,
    CatalogKey,
    CreateCustomerRequest, FieldValidationType, FormComponentPropsRef, FormResult, GetCatalogPaymentData, GetCatalogPaymentResponse,
    GetCustomerSettingData, GetCustomerSettingResponse, IconFamily, IFormField, PaletteColors, PaymentMethodData, PaymentMethodResult, PaymentMethodsResponse,
    PendingValuesData,
    PendingValuesResponse,
    ResponseCodeDB,
    ToastActionId, TypeFormField, TypeLoading, UpdateCustomerSetting
} from 'shared-types';
import { useAlertConfirmHook } from 'ui_components/alert-confirm.hook';
import { ButtonComponent } from 'ui_components/button.component';
import { FormComponent } from "ui_components/form.component";
import { IconComponent } from 'ui_components/icon.component';
import { useLoadingData } from 'ui_components/loading-data.hook';
import { PaymentCardComponent } from 'ui_components/payment-card.component';
import { colors } from 'ui_components/resources.util';
import { useSidebarContentHook } from 'ui_components/sidebar-content.hook';
import { SubscriptionContext } from 'ui_components/subscription.provider';
import { ToastContext } from 'ui_components/toast.provider';


enum Field {
    status = 'status',
    paymentMethod = 'paymentMethod',
    paymentType = 'paymentType',
    PaymentPeriod = 'PaymentPeriod'
}

interface PaymentCard {
    idPaymentMethod: string;
    nameCard: string;
    customer: string;
    country: string;
    displayBrand: string;
    expMonth: string;
    expYear: string;
    last4Card: string;
    status: string;
    defaultCard?: boolean;
}

const toastId = ToastActionId.payment


export const useCardSettingsHook = () => {
    const { showToast } = useContext(ToastContext)
    const { onGetSubscriptionStatus } = useContext(SubscriptionContext);
    const paymentMethodsData = useLoadingData<PaymentMethodsResponse, PaymentMethodData>({ dataKey: 'data' });
    const catalogPaymentData = useLoadingData<GetCatalogPaymentResponse, GetCatalogPaymentData>({ dataKey: 'data' });
    const customerSettingData = useLoadingData<GetCustomerSettingResponse, GetCustomerSettingData>({ dataKey: 'data' });
    const pendingValues = useLoadingData<PendingValuesResponse, PendingValuesData>({ dataKey: 'data' });
    const findData = useLoadingData<PaymentMethodsResponse, PaymentMethodData>({ dataKey: 'data' });
    const payData = useLoadingData()
    const addCardData = useLoadingData()


    const [selectedCard, setSelectedCard] = useState<string | null>(null);
    const [userCards, setUserCards] = useState<PaymentCard[]>([]);
    const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
    const [submitting, setSubmitting] = useState<boolean>(false);
    const [paymentData, setPaymentData] = useState<UpdateCustomerSetting | null>(null);
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethodData | null>(null);

    const paymentFormRef = useRef<FormComponentPropsRef>(null);

    const [paymentFormFields, setPaymentFormFields] = useState<IFormField[]>([
        {
            field: Field.paymentMethod,
            label: 'Payment Method',
            placeholder: 'Select payment method',
            type: TypeFormField.dropdown,
            value: '',
            hint: 'Payment method',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                data: []
            },
        },
        {
            field: Field.paymentType,
            label: 'Payment Type',
            placeholder: 'Select payment type',
            type: TypeFormField.dropdown,
            value: '',
            hint: 'Type of payment',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                data: []
            },
        },
        {
            field: Field.PaymentPeriod,
            label: 'Payment Frequency',
            placeholder: 'Select payment frequency',
            type: TypeFormField.dropdown,
            value: '',
            hint: 'How often payments are processed',
            validationType: FieldValidationType.none,
            dirty: false,
            valid: false,
            required: true,
            active: true,
            extraData: {
                data: []
            },
        },
    ]);

    useEffect(() => {
        const updateCustomerSetting = async () => {
            const idPaymentMethod = userCards.find(card => card.defaultCard)?.idPaymentMethod;
            if (!selectedCard || !idPaymentMethod) {
                showToast({
                    id: toastId,
                    title: "No card selected",
                    subtitle: "Please select a card to continue.",
                    resultCode: ResponseCodeDB.error
                })
                payData.onChangeLoading(
                    false
                )
                setSubmitting(false)
                return;
            }
            if (idPaymentMethod && submitting) {
                const data = { ...paymentData, idPaymentMethod }
                const result = await PaymentController.updateCustomerSetting(data);
                const success = result.status === ResponseCodeDB.success
                if (success) {
                    onGetInitData()
                    sidebar.onChangeDisplay(false);
                }
                showToast({
                    id: toastId,
                    title: 'Update payment',
                    subtitle: result?.message,
                    resultCode: result?.status
                })
                setSelectedCard(idPaymentMethod);
                setSubmitting(false)
                payData.onChangeLoading(
                    false
                )
            }
        }
       submitting && updateCustomerSetting()
    }, [submitting])

    useEffect(() => {
        onGetInitData()
        return () => {
            onCancelGetAllSubscriptions?.()
            onCancelGetPendingValues?.()
        }
    }, []);

    useEffect(() => {
        updateFormWithCustomerSettings(customerSettingData?.dataRef?.current?.data)
    }, [
        customerSettingData?.dataRef?.current?.data,
        catalogPaymentData?.dataRef?.current?.data
    ])

    const onGetPendingValues = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        pendingValues.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await PaymentController.getPendingValues();
        consoleLog('onGetPendingValues', result)
        pendingValues.setData(result)
        pendingValues.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onCancelRequestSidebar = () => {
        onCancelCreateSubscription?.();
        onCancelGetAllSubscriptions?.();
    }

    const onResetForm = () => {
        onCancelRequestSidebar()
    }

    // Sidebar para configuración de pagos
    const sidebar = useSidebarContentHook({
        onClose: onResetForm
    });

    // Sidebar para agregar tarjetas
    const cardSidebar = useSidebarContentHook({
        onClose: onCancelRequestSidebar
    });

    const onChangePaymentField = (data: IFormField[]) => {
        // Actualizar los campos con los nuevos datos
        const updatedField = data.find(f => f.dirty);
        if (updatedField && updatedField.field === Field.PaymentPeriod) {
            if (updatedField.value && typeof updatedField.value === 'object' && !updatedField.value.code && updatedField.extraData?.data) {
                const valueStr = Object.values(updatedField.value)[0]?.toString();
                if (valueStr) {
                    const correctOption = updatedField.extraData.data.find(
                        (opt: any) => opt.value === valueStr
                    );
                    if (correctOption) {
                        updatedField.value = correctOption;
                        updatedField.valid = true;
                    }
                }
            }
        }

        setPaymentFormFields([...data]);
    };

    const handleSubmit = async (paymentMethod: PaymentMethodResult) => {
        const request: CreateCustomerRequest = {
            card_name: paymentMethod?.card_name,
            name: paymentMethod?.billing_details?.name,
            email: paymentMethod?.billing_details?.email,
            phone: paymentMethod?.billing_details?.phone,
            paymentMethod: paymentMethod.id,
            country: paymentMethod.billing_details.address?.country,
            line1: paymentMethod.billing_details.address?.line1,
            postal_code: paymentMethod.billing_details?.address.postal_code,
            display_brand: paymentMethod.card?.display_brand,
            exp_month: paymentMethod.card?.exp_month,
            exp_year: paymentMethod.card?.exp_year,
            funding: paymentMethod.card?.funding,
            last4: paymentMethod.card?.last4,
            state: paymentMethod.billing_details.address?.state
        }
        addCardData.onChangeLoading(
            true
        )
        const result = await PaymentController.createCustomer(request);
        addCardData.setData(result)
        addCardData.onChangeLoading(
            false
        )
        showToast({
            id: toastId,
            title: 'Add card',
            subtitle: result?.message,
            resultCode: result?.status
        })

        if (result.status === ResponseCodeDB.success) {
            cardSidebar.onChangeDisplay(false);
            onGetSubscriptionStatus()
            onGetInitData()
        }
    }

    const renderPaymentCardForm = useMemo(() => {
        return (
            <PaymentCardComponent
                handleSubmit={handleSubmit}
                loading={addCardData?.loadingsRef?.current?.find} />
        );
    }, [addCardData?.loadingsRef?.current?.find]);


    const openSidebar = () => {
        sidebar.onChangeDisplay(true, {
            title: 'Payment Settings',
        });
    };

    const openCardSidebar = () => {
        cardSidebar.onChangeDisplay(true, {
            title: 'Card Information'
        });
    };


    const onGetInitData = () => {
        onGetAllPaymentMethods()
        onGetCatalogPayment()
        onGetCustomerSetting()
        onGetPendingValues()
    }

    const onGetCatalogPayment = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {        
        catalogPaymentData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const body: CatalogDataRequest = {
            name: [ CatalogKey.paymentPeriod,  CatalogKey.paymentMethod, CatalogKey.paymentType ]
        }
        const result = await CatalogController.getCatalogData(body);
        consoleLog('onGetCatalogPayment', result)
        if (result?.status === ResponseCodeDB.success) {            
            // Categorizar los datos del catálogo
            if (result.data && Array.isArray(result.data)) {
                // Filtrar los métodos de pago
                const paymentMethods = result.data.filter(item => item.nameCatalog === 'PaymentMethod').map(item => ({
                    name: item.value,
                    code: item.idDetail,
                }));

                // Filtrar los períodos de pago
                const paymentPeriods = result.data.filter(item => item.nameCatalog === 'PaymentPeriod').map(item => {
                    const period = {
                        name: item.code.split('/')[1], // Nombre legible (Monthly, Yearly, etc.)
                        code: item.idDetail
                    };
                    return period;
                });


                // Filtrar los tipos de pago
                const paymentTypes = result.data.filter(item => item.nameCatalog === 'PaymentType').map(item => ({
                    name: item.value,
                    code: item.idDetail,
                }));

                // Actualizar los campos del formulario con los datos del catálogo
                const updatedFields = [...paymentFormFields];

                // Actualizar el campo de método de pago
                const paymentMethodField = updatedFields.find(field => field.field === Field.paymentMethod);
                if (paymentMethodField) {
                    paymentMethodField.extraData = {
                        data: paymentMethods
                    };
                }

                // Actualizar el campo de tipo de pago
                const paymentTypeField = updatedFields.find(field => field.field === Field.paymentType);
                if (paymentTypeField) {
                    paymentTypeField.extraData = {
                        data: paymentTypes
                    };
                }

                // Actualizar el campo de frecuencia de pago
                const paymentPeriodField = updatedFields.find(field => field.field === Field.PaymentPeriod);
                if (paymentPeriodField) {
                    paymentPeriodField.extraData = {
                        data: paymentPeriods
                    };
                }

                // Actualizar los campos del formulario
                setPaymentFormFields(updatedFields);
            }
        }

        catalogPaymentData.setData(result);
        catalogPaymentData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    // Función para actualizar los valores del formulario con los datos del cliente
    const updateFormWithCustomerSettings = (customerData: GetCustomerSettingData) => {
        if (!customerData) return;

        const updatedFields = [...paymentFormFields];

        updatedFields.forEach(field => {
            if (field.field === Field.paymentMethod && customerData.idPaymentMethod && field.extraData?.data) {
                const option = field.extraData.data.find((opt: any) => opt.code === customerData.idPaymentMethod);
                if (option) {
                    field.value = option;
                    field.valid = true;
                    field.dirty = true;
                }
            }
            else if (field.field === Field.paymentType && customerData.idPaymentType && field.extraData?.data) {
                const option = field.extraData.data.find((opt: any) => opt.code === customerData.idPaymentType);
                if (option) {
                    field.value = option;
                    field.valid = true;
                    field.dirty = true;
                }
            }
            else if (field.field === Field.PaymentPeriod && customerData.idPaymentPeriod && field.extraData?.data) {
                const option = field.extraData.data.find((opt: any) => opt.code === customerData.idPaymentPeriod);

                if (option) {
                    field.value = option;
                    field.valid = true;
                    field.dirty = true;
                }
            }
        });

        // Actualizar el estado
        setPaymentFormFields([...updatedFields]);
    };


    const onGetCustomerSetting = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        customerSettingData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await PaymentController.getCustomerSetting();
        consoleLog('onGetCustomerSetting', result)
        customerSettingData.setData(result);
        customerSettingData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }

    const onCancelGetCustomerSetting = () => {
        onCancelGetCustomerSetting()
    }

    const onGetAllPaymentMethods = async (
        enableLoading = true,
        typeLoading: TypeLoading = TypeLoading.find
    ) => {
        paymentMethodsData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await PaymentController.getAllPaymentMethods();
        consoleLog('onGetAllPaymentMethods', result)
        if (result?.data) {
            const activeCards: PaymentCard[] = result?.data?.filter?.(item => item.status?.toLowerCase() === 'active');
            const defaultCard: PaymentCard = activeCards.find(item => item.defaultCard);
            setUserCards(activeCards as unknown as PaymentCard[]);
            setSelectedCard(defaultCard?.idPaymentMethod);
        } else {
            setUserCards([]);
        }
        if (result?.status === ResponseCodeDB.success) paymentMethodsData.onChangePage(true)
        paymentMethodsData.setData(result)
        paymentMethodsData.onChangeLoading(
            false,
            typeLoading,
            enableLoading
        )
    }


    const handlePaymentFormSubmit = (formResult: FormResult) => {


        if (userCards.length === 0) {
            showToast({
                id: toastId,
                title: "No cards",
                subtitle: "No cards found. Please add a card to continue.",
                resultCode: ResponseCodeDB.error
            })
            return;
        }

        const idPaymentMethod = userCards.find(card => card.defaultCard)?.idPaymentMethod;
        const allFieldsValid = formResult.raw?.every(field => !field.required || field.valid) || formResult.valid;

        if (allFieldsValid) {
            const paymentMethodToUse = idPaymentMethod || selectedCard;

            const paymentData: UpdateCustomerSetting = {
                idPaymentMethod: paymentMethodToUse || '',
                paymentMethod: formResult.data?.paymentMethod?.code ?? '',
                paymentPeriod: formResult.data?.PaymentPeriod?.code ?? '',
                paymentType: formResult.data?.paymentType?.code ?? ''
            };

            setPaymentData(paymentData);
            setSubmitting(true);
            setFormSubmitted(true);

            payData.onChangeLoading(
                true
            )
        }
    };

    const updateCards = (cardId: string) => {
        if (!userCards || userCards.length === 0) return;
        const updatedCards = userCards.map(card => ({
            ...card,
            defaultCard: card.idPaymentMethod === cardId
        }));
        setSelectedCard(cardId);
        setUserCards(updatedCards);
    };

    const onDelete = (action?: AlertAction) => {
        if (action === AlertAction.confirm) {
            onDeletePaymentMethod()
        }
    }

    const alert_ = useAlertConfirmHook({
        onClose: onDelete
    });

   

    const onDeletePaymentMethod = async (enableLoading = true, typeLoading: TypeLoading = TypeLoading.find) => {

        findData.onChangeLoading(
            true,
            typeLoading,
            enableLoading
        )
        const result = await PaymentController.inactivePaymentMethod({
            idPaymentMethod: paymentMethod?.idPaymentMethod
        })

        findData.setData(result)
        showToast({
            id: toastId,
            title: "Payment Method",
            subtitle: result?.message,
            resultCode: result?.status
        })
        if (result.status === ResponseCodeDB.success) {
            onGetInitData()
            findData.onChangeLoading(
                false,
                typeLoading,
                enableLoading
            )
        }
    }

    const onConfirmDeletePayment = (data: PaymentMethodData, e: React.MouseEvent) => {
        e.stopPropagation();
        setPaymentMethod(data);
        const tint = colors.warning as PaletteColors
        alert_.onChangeDisplay(true, {
            title: 'Are you sure to pay this element',
            message: 'This action cannot be reversed',
            color: tint,
            icon: <IconComponent family={IconFamily.fontAwesome6} name='FaCircleExclamation' color={tint} size={25} />,
            extraData: {
                colorClassName: 'warning'
            }
        });
    }



    const renderCards = () => {

        const getCardBackground = (index: number) => {
            if (index % 2 === 0) {
                return `linear-gradient(45deg, ${colors.blue}, ${colors.link})`;
            } else {
                return `linear-gradient(45deg, ${colors.primary}, ${colors.secondary90})`;
            }
        };


        if (!userCards || userCards.length === 0) {
            return (
                <div className="flex flex-column gap-3 mt-4">
                    <label className="font-medium" style={{ color: colors.secondary }}>Select card</label>

                    <div className="flex flex-wrap gap-3">
                        {/* Botón para añadir nueva tarjeta */}
                        <div
                            className="relative border-round-xl overflow-hidden cursor-pointer flex justify-content-center align-items-center"
                            style={{ width: '210px', height: '110px', background: '#f0f0f0' }}
                            onClick={() => openCardSidebar()}
                        >
                            <div className="flex flex-column align-items-center gap-2">
                                <ButtonComponent
                                    icon="pi pi-plus"
                                    className="p-button-rounded p-button-text"
                                    container={{ color: colors.secondary }}
                                    rounded={true}
                                    isText={true}
                                />
                                <span className="text-sm text-color-secondary">Add new</span>
                            </div>
                        </div>

                    </div>
                </div>
            );
        }

        return (
            <div className="flex flex-column gap-3 mt-4">
                <label className="font-medium" style={{ color: colors.secondary }}>Select card</label>

                <div className="flex flex-wrap gap-3">
                    {userCards.map((card, index) => (
                        <div key={card.idPaymentMethod || index} className="mt-1">
                            <div
                                className={`relative border-round-xl overflow-hidden cursor-pointer`}
                                style={{
                                    width: '210px',
                                    height: '120px',
                                    ...((selectedCard === card.idPaymentMethod) ? { border: '4px solid', borderColor: colors.lima } : {})
                                }}
                                onClick={() => {
                                    setSelectedCard(card.idPaymentMethod);
                                    updateCards(card.idPaymentMethod);
                                }}
                            >
                                <div
                                    className="absolute w-full h-full p-3 flex flex-column justify-content-between"
                                    style={{ background: getCardBackground(index), zIndex: 1 }}
                                >
                                    <div className="flex justify-content-between align-items-center ">
                                        <span className="text-white text-xs">{card?.displayBrand.toLocaleUpperCase()}</span>
                                        <div>
                                            <i className="pi pi-credit-card text-white ml-2 mr-2"></i>
                                            <i
                                                id={`delete-card-${card.idPaymentMethod}`}
                                                className="pi pi-trash text-white cursor-pointer"
                                                onClick={(e) => onConfirmDeletePayment(card, e)}
                                                style={{ fontSize: '1rem' }}
                                            ></i>
                                            <Tooltip target={`#delete-card-${card.idPaymentMethod}`} mouseTrack mouseTrackLeft={10}>
                                                Delete card
                                            </Tooltip>
                                        </div>
                                    </div>
                                    <div className="flex flex-column">
                                        <span className="text-white text-xs">XXXX XXXX XXXX {card.last4Card}</span>
                                        <span className="text-white text-xs">{card.nameCard}</span>
                                        <span className="text-white text-xs">{card.expMonth}/{card.expYear}</span>
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))}
                    {/* Botón para añadir nueva tarjeta */}
                    <div
                        className="relative border-round-xl overflow-hidden cursor-pointer flex justify-content-center align-items-center"
                        style={{ width: '210px', height: '120px', background: '#f0f0f0' }}
                        onClick={() => userCards.length < 2 ? openCardSidebar() : null}
                    >
                        <div className="flex flex-column align-items-center gap-2">
                            <ButtonComponent
                                icon="pi pi-plus"
                                className="p-button-rounded p-button-text"
                                container={{ color: colors.secondary }}
                                rounded={true}
                                isText={true}
                            />
                            <span className="text-sm text-color-secondary">Add new</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    const renderSidebarContent = useMemo(() => {        
        return (
            <FormComponent
                ref={paymentFormRef}
                fields={paymentFormFields}
                handlerSubmitText="Save"
                handlerSubmitContainer={{
                    marginTop: 25
                }}
                containerStyle={{
                    padding: '0.5rem'
                }}
                renderFooterForm={() => (renderCards())}
                handlerSubmit={(data) => handlePaymentFormSubmit(data)}
                onChangeField={onChangePaymentField}
                loading={payData?.loadingsRef?.current?.find}
                loadingView={catalogPaymentData?.loadingsRef?.current?.find}
            />

        );
    }, [
        paymentFormFields,
        formSubmitted,
        payData?.loadingsRef?.current?.find,
        selectedCard,
        userCards,
        catalogPaymentData?.loadingsRef?.current?.find
    ]);


    return {
        sidebar,
        cardSidebar,
        renderSidebarContent,
        renderPaymentCardForm,
        pendingValues,
        onGetPendingValues,
        openSidebar,
        alert_
    }
}


