import { Form, type FormProps } from 'antd';
import { useState } from 'react';
import { ACCOUNT_DEFAULTS } from '../constants';
import { getAccount } from '../helpers';
import type { AccountDraft, UseAccountFormProps } from '../types';

export const useAccountForm = ({ session, onSave }: UseAccountFormProps) => {
  const previous = session.mode === 'edit' ? session.account : undefined;
  const initialValues = { ...ACCOUNT_DEFAULTS, ...previous };
  const [activeKeys, setActiveKeys] = useState<string[]>([]);
  const [form] = Form.useForm<AccountDraft>();
  const type = Form.useWatch('type', form) ?? initialValues.type;
  const handleSubmit = (draft: AccountDraft) => onSave(getAccount({ draft, previous }));
  const showErrors: FormProps<AccountDraft>['onFinishFailed'] = ({ errorFields }) => {
    const sections = errorFields.map(({ name }) =>
      name[0] === 'interest' ? 'accrual' : String(name[0]),
    );
    setActiveKeys((current) => [...new Set([...current, ...sections])]);
    const first = errorFields[0];
    if (first)
      requestAnimationFrame(() =>
        form.scrollToField(first.name, { focus: true, block: 'nearest' }),
      );
  };
  return { form, type, initialValues, handleSubmit, activeKeys, setActiveKeys, showErrors };
};
