import { useState } from 'react';
import { useNavigate } from 'react-router';

import { APP_URLS } from '@/services/config/url.config';

import { useAuthStore } from '@/features/auth/store/authStore';

import { EyeDisableIcon, EyeIcon } from '@/shared/icons';

import { S_Button, S_Input } from '@/ui';
import { showToast } from '@/ui/toast/showToast';

import { authService } from '../../services/auth/auth.service';
import styles from './login.module.css';

const Login = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });
    const [errors, setErrors] = useState({
        username: '',
        password: '',
    });
    const [visible, setVisible] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { login } = useAuthStore();
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name as keyof typeof errors]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        let tempErrors = { username: '', password: '' };
        let isValid = true;

        if (!formData.username) {
            tempErrors.username = 'Telefon nömrəsi və ya email daxil edin';
            isValid = false;
        }
        if (!formData.password) {
            tempErrors.password = 'Şifrə daxil edin';
            isValid = false;
        }

        setErrors(tempErrors);
        return isValid;
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        setLoading(true);
        try {
            const resData = await authService.login(formData);
            login(resData);
            showToast({ label: 'Hesaba uğurla giriş olundu', type: 'success' });
            navigate(APP_URLS.anaSehife());
        } catch (error: any) {
            console.log(error?.data?.message || 'Giriş uğursuz oldu');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.wrapper}>
            <form className={styles.form} onSubmit={handleLogin}>
                <div className={styles.inputs}>
                    <S_Input
                        name="username"
                        type="text"
                        label="Telefon nömrəsi və ya email"
                        placeholder="Telefon nömrəsi və ya email"
                        value={formData.username}
                        onChange={handleChange}
                        state={errors.username ? 'error' : 'default'}
                        description={errors.username}
                    />

                    <S_Input
                        name="password"
                        label="Şifrə"
                        placeholder="********"
                        value={formData.password}
                        onChange={handleChange}
                        state={errors.password ? 'error' : 'default'}
                        description={errors.password}
                        icon={
                            visible ? (
                                <EyeIcon width={18} color="var(--content-tertiary)" />
                            ) : (
                                <EyeDisableIcon width={18} color="var(--content-tertiary)" />
                            )
                        }
                        iconPosition="right"
                        type={visible ? 'text' : 'password'}
                        onClickIcon={() => setVisible(!visible)}
                    />
                </div>

                <br />
                <S_Button type="submit" variant="primary" color="primary" isLoading={loading}>
                    Daxil ol
                </S_Button>
            </form>
        </div>
    );
};

export default Login;
