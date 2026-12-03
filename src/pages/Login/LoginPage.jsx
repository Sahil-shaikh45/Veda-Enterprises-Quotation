import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Lock, Mail, ShieldCheck, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      email: 'vedaenterprises05@gmail.com',
      password: 'admin'
    }
  });

  const onSubmit = (data) => {
    login(data.email, data.password);
    toast.success('Welcome back to VEDA Enterprises Admin Console!');
    navigate('/admin');
  };

  return (
    <div 
      className="min-vh-100 d-flex align-items-center justify-content-center py-5 px-3"
      style={{
        backgroundColor: '#FFF8F0',
        background: 'radial-gradient(circle at 10% 20%, rgba(242, 140, 0, 0.08) 0%, rgba(84, 36, 13, 0.05) 90%)'
      }}
    >
      <div className="w-100" style={{ maxWidth: '440px' }}>
        <div className="veda-card p-3 p-sm-4 p-md-5 shadow-lg border" style={{ borderColor: '#E8DDD2' }}>
          {/* Logo */}
          <div className="text-center mb-4">
            <Link to="/" className="d-inline-block p-2 bg-white rounded shadow-sm border mb-3">
              <img 
                src="/veda_logo.png" 
                alt="VEDA ENTERPRISES" 
                style={{ height: '52px', width: 'auto' }}
              />
            </Link>
            <h4 className="fw-bold mb-1" style={{ color: '#54240D' }}>
              Admin Console Login
            </h4>
            <p className="text-muted mb-0" style={{ fontSize: '0.84rem' }}>
              Quotation Management & ERP System
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label className="form-label">Email / Username</label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Mail size={16} color="#8F8078" />
                </span>
                <input
                  type="text"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  placeholder="vedaenterprises05@gmail.com"
                  {...register('email', { required: 'Email is required' })}
                />
              </div>
              {errors.email && <div className="invalid-feedback d-block">{errors.email.message}</div>}
            </div>

            <div className="mb-4">
              <label className="form-label">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <Lock size={16} color="#8F8078" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                  placeholder="Enter password"
                  {...register('password', { required: 'Password is required' })}
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <div className="invalid-feedback d-block">{errors.password.message}</div>}
            </div>

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4 text-xs" style={{ fontSize: '0.8rem' }}>
              <div className="form-check">
                <input type="checkbox" className="form-check-input" id="rememberMe" defaultChecked />
                <label className="form-check-label text-muted" htmlFor="rememberMe">Remember me</label>
              </div>
              <span className="badge bg-light text-success border">
                Demo: admin / admin
              </span>
            </div>

            <button
              type="submit"
              className="btn btn-veda-orange w-100 text-white fw-bold py-2 shadow d-flex align-items-center justify-content-center gap-2 mb-3"
            >
              <span>Sign In to Dashboard</span>
              <ArrowRight size={16} />
            </button>

            <div className="text-center">
              <Link to="/" className="text-decoration-none fw-semibold" style={{ color: '#54240D', fontSize: '0.85rem' }}>
                ← Return to Public Website
              </Link>
            </div>
          </form>
        </div>

        <div className="text-center mt-3 text-muted" style={{ fontSize: '0.78rem' }}>
          VEDA ENTERPRISES • GSTIN: 27CMBPN7763A1Z2 • Lonand, Satara
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
