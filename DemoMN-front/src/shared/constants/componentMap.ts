import {
    S_Catalog,
    S_Checkbox,
    S_DatePicker,
    S_DateRangeDatePicker,
    S_DateTimePicker,
    S_MoneyBox,
    S_NumberBox,
    S_RadioGroup,
    S_Textbox,
    S_TimePicker,
} from '@/ui';
import GroupBox from '@/ui/groupbox';
import S_Textarea from '@/ui/input/input-textarea';

export type ComponentType = 'textbox' | 'numberbox';

export const componentMap: Record<string, any> = {
    textbox: S_Textbox,
    numberbox: S_NumberBox,
    textarea: S_Textarea,
    moneybox: S_MoneyBox,
    datepicker: S_DatePicker,
    datetimepicker: S_DateTimePicker,
    timepicker: S_TimePicker,
    checkbox: S_Checkbox,
    catalog: S_Catalog,
    radio: S_RadioGroup,
    groupbox: GroupBox,
    daterangepicker: S_DateRangeDatePicker,
};
