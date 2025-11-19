import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { loginUser } from '../services/auth';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState('');

  const initialValues = { email: '', password: '', remember: true };

  const validationSchema = Yup.object().shape({
    email: Yup.string().email('Yaroqsiz email').required('Email talab qilinadi'),
    password: Yup.string().min(6, 'Kamida 6 ta belgi').required('Parol talab qilinadi'),
  });

  async function handleSubmit(values, { setSubmitting }) {
    setServerError('');
    try {
      const data = await loginUser({ email: values.email, password: values.password });
      if (values.remember) {
        localStorage.setItem('token', data.token);
      } else {
        sessionStorage.setItem('token', data.token);
      }
      navigate('/');
    } catch (err) {
      setServerError(err.message || 'Login xatosi');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="form-title">Kirish</h2>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          {({ isSubmitting }) => (
            <Form>
              <div className="form-field">
                <label>Email</label>
                <Field name="email" type="email" as="input" />
                <div className="error"><ErrorMessage name="email" /></div>
              </div>

              <div className="form-field">
                <label>Parol</label>
                <Field name="password" type="password" as="input" />
                <div className="error"><ErrorMessage name="password" /></div>
              </div>

              <div style={{display:'flex',alignItems:'center',gap:12}}>
                <label style={{display:'flex',alignItems:'center',gap:8}}>
                  <Field type="checkbox" name="remember" style={{width:16,height:16}} />
                  <span className="muted">Eslab qolish</span>
                </label>
              </div>

              {serverError && <div className="error">{serverError}</div>}

              <div className="form-actions">
                <button className="btn-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Kuting...' : 'Kirish'}</button>
                <div className="muted">Yoki <Link to="/register">ro'yxatdan o'tish</Link></div>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Login;
