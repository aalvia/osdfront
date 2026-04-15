import { formatCurrency } from 'library-generic';
import React, { useContext, useMemo } from 'react';
import { TypeDateFormat } from 'shared-types';
import { CompensationDetailRowProps, CompensationField, CompensationStatus } from 'shared-types-product';
import { dateToFormatDate, DictionaryContext } from 'ui-components';

import { CyclesStyles } from '../';
import { CycleDetailsStyles } from './';

export const useCompensationDetailRowHook = (props: CompensationDetailRowProps) => {
    const { compensationData, isTrueUpCycle, getStatusStyle } = props;

    const { getLabelLanguage } = useContext(DictionaryContext);
    const { withoutDate } = getLabelLanguage('others.invalidDates');
    const { amountLabel, totalLabel } = getLabelLanguage('providers.common');
    const {
        overwrittenLabel,
        resubmittedLabel,
        submittedByLabel,
        approvedByLabel,
        declinedByLabel,
        closedByLabel,
        contractPercLabel,
        trueUpAmountLabel,
        paidToDateLabel,
        guaranteeLabel,
        deductionsLabel,
        totalOwedLabel,
    } = getLabelLanguage('providers.compensations');

    const formatAuditDate = (date?: string) => {
        if (!date) return withoutDate;
        return dateToFormatDate(date, TypeDateFormat.full02);
    };

    const getNegativeClass = (value: number) => {
        return value <= 0 ? CycleDetailsStyles.DangerText : null;
    };

    const getCalculatedFormula = () => {
        const plusSymbol = <>&#43;</>;
        const minusSymbol = <>&#8722;</>;
        const measureType = compensationData[CompensationField.MeasureType] ?? '';
        const amount = compensationData[CompensationField.Amount] ?? 0;
        const contractRate = compensationData[CompensationField.Contract] ?? 0;
        const trueUpAmount = compensationData[CompensationField.TrueUpAmount] ?? 0;
        const trueUpAmountSymbol = trueUpAmount >= 0 ? plusSymbol : minusSymbol;
        const paidToDateAmount = compensationData[CompensationField.PaidToDate] ?? 0;
        const paidToDateSymbol = paidToDateAmount <= 0 ? minusSymbol : plusSymbol;
        const guaranteeAmount = compensationData[CompensationField.Guarantee] ?? 0;
        const guaranteeSymbol = guaranteeAmount <= 0 ? minusSymbol : plusSymbol;
        const deductionsAmount = compensationData[CompensationField.Deductions] ?? 0;
        const deductionsSymbol = deductionsAmount <= 0 ? minusSymbol : plusSymbol;
        const totalAmount =
            (isTrueUpCycle
                ? compensationData[CompensationField.TotalOwed]
                : compensationData[CompensationField.Total]) ?? 0;
        const deductionsColorClass = getNegativeClass(deductionsAmount) || CycleDetailsStyles.SuccessText;
        const formulaSecondPart = [
            {
                label: trueUpAmountLabel,
                amount: trueUpAmount,
                symbol: trueUpAmountSymbol,
            },
            {
                label: guaranteeLabel,
                amount: guaranteeAmount,
                symbol: guaranteeSymbol,
            },
            {
                label: paidToDateLabel,
                amount: paidToDateAmount,
                symbol: paidToDateSymbol,
            },
            {
                label: deductionsLabel,
                amount: deductionsAmount,
                symbol: deductionsSymbol,
                extraSymbolClass: deductionsColorClass,
            },
        ];
        return (
            <div className="flex gap-1 align-items-center justify-content-center">
                <span>{measureType}</span>
                <table className={CycleDetailsStyles.FormulaTable}>
                    <tbody>
                        <tr>
                            <td className={CycleDetailsStyles.MathSymbol}>&#10088;</td>
                            <td className={getNegativeClass(amount)}>{formatCurrency(amount, 'USD')}</td>
                            <td className={CycleDetailsStyles.MathSymbol}>&#215;</td>
                            <td className={getNegativeClass(contractRate)}>{contractRate}%</td>
                            <td className={CycleDetailsStyles.MathSymbol}>&#10089;</td>
                            {formulaSecondPart.map((term) => {
                                return term.amount === 0 ? (
                                    <React.Fragment key={term.label} />
                                ) : (
                                    <React.Fragment key={term.label}>
                                        <td
                                            className={`${CycleDetailsStyles.MathSymbol} ${term.extraSymbolClass || ''}`}
                                        >
                                            {term.symbol}
                                        </td>
                                        <td className={getNegativeClass(term.amount)}>
                                            {formatCurrency(Math.abs(term.amount), 'USD')}
                                        </td>
                                    </React.Fragment>
                                );
                            })}
                            <td className={CycleDetailsStyles.MathSymbol}>&#61;</td>
                            <td className={getNegativeClass(totalAmount)}>{formatCurrency(totalAmount, 'USD')}</td>
                        </tr>
                        <tr>
                            <td />
                            <td className={CycleDetailsStyles.FormulaHint}>{amountLabel}</td>
                            <td />
                            <td className={CycleDetailsStyles.FormulaHint}>{contractPercLabel}</td>
                            <td />
                            {formulaSecondPart.map((term) => {
                                return term.amount === 0 ? (
                                    <React.Fragment key={term.label} />
                                ) : (
                                    <React.Fragment key={term.label}>
                                        <td />
                                        <td className={CycleDetailsStyles.FormulaHint}>{term.label}</td>
                                    </React.Fragment>
                                );
                            })}
                            <td />
                            <td className={CycleDetailsStyles.FormulaHint}>
                                {isTrueUpCycle ? totalOwedLabel : totalLabel}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        );
    };

    const getAmountTotal = () => {
        return formatCurrency(compensationData[CompensationField.Total] ?? 0, 'USD');
    };

    const renderHeader = useMemo(() => {
        const submittedBy = compensationData[CompensationField.SubmittedBy];
        const resubmittedBy = compensationData[CompensationField.ResubmittedBy];
        const approvedBy = compensationData[CompensationField.ApprovedBy];
        const overwrittenBy = compensationData[CompensationField.OverwrittenBy];
        const declinedBy = compensationData[CompensationField.DeclinedBy];
        const closedBy = compensationData[CompensationField.ClosedBy];
        const isOverwritten = compensationData[CompensationField.IsOverwritten] === true;
        const isResubmitted = compensationData[CompensationField.IsResubmitted] === true;
        const showAuditFields = compensationData.statusHeader !== CompensationStatus.Open;
        const showSubmittedBy = !!submittedBy;
        const showApprovedBy = !!approvedBy || isOverwritten;
        const showDeclinedBy = !!declinedBy;
        const showClosedBy = !!closedBy;
        return (
            showAuditFields && (
                <div className={`row-header w-full flex flex-row gap-3 px-1 ${CycleDetailsStyles.RowHeader}`}>
                    {[
                        {
                            show: showSubmittedBy,
                            title: submittedByLabel,
                            extraInfo: resubmittedLabel,
                            showExtraInfo: isResubmitted,
                            status: CompensationStatus.Submitted,
                            user: isResubmitted ? resubmittedBy : submittedBy,
                            date: isResubmitted
                                ? compensationData[CompensationField.ResubmittedAt]
                                : compensationData[CompensationField.SubmittedAt],
                        },
                        {
                            show: showApprovedBy,
                            title: approvedByLabel,
                            extraInfo: overwrittenLabel,
                            showExtraInfo: isOverwritten,
                            status: CompensationStatus.Approved,
                            user: isOverwritten ? overwrittenBy : approvedBy,
                            date: isOverwritten
                                ? compensationData[CompensationField.OverwrittenAt]
                                : compensationData[CompensationField.ApprovedAt],
                        },
                        {
                            show: showDeclinedBy,
                            title: declinedByLabel,
                            status: CompensationStatus.Declined,
                            user: declinedBy,
                            date: compensationData[CompensationField.DeclinedAt],
                        },
                        {
                            show: showClosedBy,
                            title: closedByLabel,
                            status: CompensationStatus.Closed,
                            user: closedBy,
                            date: compensationData[CompensationField.ClosedAt],
                        },
                    ].map((data) => (
                        <div
                            key={data.status}
                            className="flex-column"
                            style={{ display: data.show ? 'flex' : 'none', width: '25%' }}
                        >
                            <div
                                className={CyclesStyles.StatusBadge}
                                style={{
                                    ...getStatusStyle(data.status),
                                    backgroundColor: 'transparent',
                                }}
                            >
                                {data.title}
                                {data.showExtraInfo && (
                                    <span className={CycleDetailsStyles.ExtraInfoLabel} style={{ fontSize: '0.7rem' }}>
                                        ({data.extraInfo})
                                    </span>
                                )}
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                {data.user ?? ''} - {formatAuditDate(data.date)}
                            </div>
                        </div>
                    ))}
                </div>
            )
        );
    }, [compensationData]);

    const renderFooter = useMemo(
        () => (
            <div
                className="row-footer w-full flex flex-row gap-3 flex-nowrap"
                style={{ paddingBottom: '10px', alignItems: 'center', paddingInline: '0.75rem' }}
            >
                <div className={CycleDetailsStyles.RowFooter}>{getCalculatedFormula()}</div>
                <div className={CycleDetailsStyles.DashedHorizontalSpacerBold} style={{ marginTop: '10px' }} />
                <div className={CycleDetailsStyles.RowFooter}>{getAmountTotal()}</div>
            </div>
        ),
        [compensationData]
    );

    return {
        renderHeader,
        renderFooter,
    };
};
