import { forwardRef } from 'react';

import S_Input from '../input';
import { I_InputProps } from '../input/input-types';

export interface TextBoxProps extends I_InputProps {}

const S_Textbox = forwardRef<HTMLInputElement, TextBoxProps>((props, ref) => {
    return <S_Input ref={ref} type="text" {...props} />;
});

export default S_Textbox;
