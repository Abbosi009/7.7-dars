import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { registerUser } from '../services/auth';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const initialValues = { name: '', email: '', password: '', confirm: '' };

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Ism talab qilinadi'),
    email: Yup.string().email('Yaroqsiz email').required('Email talab qilinadi'),
    password: Yup.string().min(6, 'Kamida 6 ta belgi').required('Parol talab qilinadi'),
    confirm: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Parollar mos kelmadi')
      .required('Tasdiqlash talab qilinadi'),
  });

  async function handleSubmit(values, { setSubmitting }) {
    setServerError('');
    try {
      await registerUser({ name: values.name, email: values.email, password: values.password });
      setSuccess('Roʻyxatdan oʻtish muvaffaqiyatli! Endi login qiling.');
      setTimeout(() => navigate('/login'), 1200);
    } catch (err) {
      setServerError(err.message || 'Xato');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="form-title">Ro'yxatdan o'tish</h2>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ isSubmitting }) => (
            <Form>
              <div className="form-field">
                <label>Ism</label>
                <Field name="name" as="input" />
                <div className="error"><ErrorMessage name="name" /></div>
              </div>

              <div className="form-field">
                <label>Email</label>
                <Field name="email" type="email" as="input" />
                <div className="error"><ErrorMessage name="email" /></div>
              </div>

              <div className="form-field">
                <label>Parol</label>
                <div style={{position:'relative'}}>
                  <Field name="password" type={showPassword ? 'text' : 'password'} as="input" />
                  <button type="button" onClick={() => setShowPassword(s => !s)} style={{position:'absolute',right:8,top:8,background:'transparent',border:'none',color:'inherit',cursor:'pointer'}}> {showPassword ? 'Hide' : 'Show'}</button>
                </div>
                <div className="error"><ErrorMessage name="password" /></div>
              </div>

              <div className="form-field">
                <label>Parolni tasdiqlash</label>
                <div style={{position:'relative'}}>
                  <Field name="confirm" type={showConfirm ? 'text' : 'password'} as="input" />
                  <button type="button" onClick={() => setShowConfirm(s => !s)} style={{position:'absolute',right:8,top:8,background:'transparent',border:'none',color:'inherit',cursor:'pointer'}}> {showConfirm ? 'Hide' : 'Show'}</button>
                </div>
                <div className="error"><ErrorMessage name="confirm" /></div>
              </div>

              {serverError && <div className="error">{serverError}</div>}
              {success && <div className="success">{success}</div>}

              <div className="form-actions">
                <button className="btn-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Kuting...' : 'Roʻyxatdan oʻtish'}</button>
                <div className="muted">Allaqachon a'zomisiz? <Link to="/login">Kirish</Link></div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Register;
