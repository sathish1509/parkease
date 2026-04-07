import React, { useState } from 'react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css'; 

export default function Auth({ onLogin }) {
  const [isLoginView, setIsLoginView] = useState(true);
  const [authStep, setAuthStep] = useState('details'); // 'details' or 'otp'
  
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    phone: '',
    email: '',
    password: ''
  });
  const [otp, setOtp] = useState('');

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (formData.email && formData.password) {
      onLogin();
    }
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (formData.phone && formData.name && formData.dob && formData.email && formData.password) {
       setAuthStep('otp');
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp === '1234') {
       onLogin();
    } else {
       alert("Invalid OTP! Try '1234'");
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100%', backgroundColor: 'var(--clr-bg-deep)' }}>
      {/* Left Side: Branding */}
      <div style={{ 
        flex: 1, 
        background: 'linear-gradient(135deg, var(--clr-bg-card), var(--clr-bg-deep))',
        borderRight: '1px solid var(--clr-border)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
         <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(79,142,247,0.1) 0%, transparent 70%)', borderRadius: '50%' }}></div>
         <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(0,229,195,0.05) 0%, transparent 70%)', borderRadius: '50%' }}></div>
         
         <div style={{ zIndex: 10, textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{
                width: '64px', height: '64px', borderRadius: '16px',
                background: 'linear-gradient(135deg, var(--clr-primary), var(--clr-accent))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 40px var(--clr-primary-glow)'
              }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                  <circle cx="7" cy="17" r="2" />
                  <path d="M9 17h6" />
                  <circle cx="17" cy="17" r="2" />
                </svg>
              </div>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', fontWeight: 800, letterSpacing: '-1px', marginBottom: '16px', background: 'linear-gradient(to right, #fff, var(--clr-accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
               ParkSmart
            </h1>
            <p style={{ fontSize: '1.1rem', color: 'var(--clr-text-secondary)', maxWidth: '400px', lineHeight: 1.6 }}>
               The intelligent IoT ecosystem for real-time parking management and bookings.
            </p>
         </div>
      </div>

      {/* Right Side: Form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
         <div className="card" style={{ width: '100%', maxWidth: '480px', padding: '40px', boxShadow: '0 24px 80px rgba(0,0,0,0.4)', borderRadius: '24px', maxHeight: '90vh', overflowY: 'auto' }}>
            
            <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', background: 'var(--clr-bg-deep)', padding: '6px', borderRadius: '12px' }}>
               <button 
                 type="button"
                 style={{ flex: 1, padding: '12px', borderRadius: '8px', border: 'none', background: isLoginView ? 'var(--clr-bg-card)' : 'transparent', color: isLoginView ? '#fff' : 'var(--clr-text-muted)', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', boxShadow: isLoginView ? '0 4px 12px rgba(0,0,0,0.2)' : 'none' }}
                 onClick={() => { setIsLoginView(true); setAuthStep('details'); }}
               >
                 Log In
               </button>
               <button 
                 type="button"
                 style={{ flex: 1, padding: '12px', borderRadius: '8px', border: 'none', background: !isLoginView ? 'var(--clr-bg-card)' : 'transparent', color: !isLoginView ? '#fff' : 'var(--clr-text-muted)', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', boxShadow: !isLoginView ? '0 4px 12px rgba(0,0,0,0.2)' : 'none' }}
                 onClick={() => { setIsLoginView(false); setAuthStep('details'); }}
               >
                 Sign Up
               </button>
            </div>

            {authStep === 'details' ? (
              <form onSubmit={isLoginView ? handleLoginSubmit : handleSignupSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                 
                 {isLoginView ? (
                   // LOG IN VIEW
                   <>
                     <div>
                        <label className="input-label">Email Address</label>
                        <input 
                          type="email" 
                          className="input" 
                          placeholder="operator@parksmart.io"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          required
                        />
                     </div>
                     <div>
                        <label className="input-label">Password</label>
                        <input 
                          type="password" 
                          className="input" 
                          placeholder="••••••••"
                          value={formData.password}
                          onChange={(e) => setFormData({...formData, password: e.target.value})}
                          required
                        />
                     </div>
                     <button type="submit" className="btn btn-primary" style={{ padding: '14px', fontSize: '1rem', justifyContent: 'center', marginTop: '12px' }}>
                        Log In
                     </button>
                   </>
                 ) : (
                   // SIGN UP VIEW
                   <>
                      <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ flex: 1 }}>
                          <label className="input-label">Full Name</label>
                          <input 
                            type="text" 
                            className="input" 
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            required
                          />
                        </div>
                        <div style={{ flex: 1 }}>
                          <label className="input-label">Date of Birth</label>
                          <input 
                            type="date" 
                            className="input" 
                            style={{ colorScheme: 'dark' }}
                            value={formData.dob}
                            onChange={(e) => setFormData({...formData, dob: e.target.value})}
                            required
                          />
                        </div>
                      </div>
                      
                      <div>
                         <label className="input-label">Email Address</label>
                         <input 
                           type="email" 
                           className="input" 
                           placeholder="user@example.com"
                           value={formData.email}
                           onChange={(e) => setFormData({...formData, email: e.target.value})}
                           required
                         />
                      </div>
                      
                      <div>
                         <label className="input-label">Create Password</label>
                         <input 
                           type="password" 
                           className="input" 
                           placeholder="••••••••"
                           value={formData.password}
                           onChange={(e) => setFormData({...formData, password: e.target.value})}
                           required
                         />
                      </div>

                      <div>
                        <label className="input-label">Verify Phone Number</label>
                        <div className="phone-input-container">
                           <PhoneInput
                              placeholder="Enter phone number"
                              value={formData.phone}
                              onChange={(val) => setFormData({...formData, phone: val})}
                              defaultCountry="US"
                              international
                              className="input"
                              style={{ border: 'none', padding: 0 }}
                           />
                        </div>
                      </div>
                      <button type="submit" className="btn btn-primary" style={{ padding: '14px', fontSize: '1rem', justifyContent: 'center', marginTop: '8px' }}>
                        Send OTP Code
                      </button>
                   </>
                 )}
              </form>
            ) : (
              // OTP VERIFICATION VIEW (Only for Sign Up)
              <form onSubmit={handleVerifyOtp} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                 <div style={{ textAlign: 'center', marginTop: '-12px' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '8px' }}>Verify Your Phone</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--clr-text-muted)' }}>We sent an SMS with a code to {formData.phone}</p>
                 </div>
                 
                 <div>
                    <input 
                      type="text" 
                      className="input" 
                      placeholder="e.g. 1234"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      maxLength={4}
                      style={{ fontSize: '2rem', letterSpacing: '0.5em', textAlign: 'center', padding: '20px', borderRadius: '16px' }}
                      required 
                    />
                    <div style={{ fontSize: '0.75rem', color: 'var(--clr-text-muted)', textAlign: 'center', marginTop: '12px' }}>
                      Tip: Use "1234" for this demo
                    </div>
                 </div>

                 <button type="submit" className="btn btn-primary" style={{ padding: '14px', fontSize: '1rem', justifyContent: 'center' }}>
                    Authenticate & Enter
                 </button>
                 <button type="button" className="btn btn-ghost" onClick={() => setAuthStep('details')} style={{ justifyContent: 'center', fontSize: '0.85rem' }}>
                    Change phone number
                 </button>
              </form>
            )}

         </div>
      </div>

       <style>{`
         .phone-input-container .PhoneInput {
            display: flex;
            align-items: center;
         }
         .phone-input-container .PhoneInputCountry {
            margin-right: 12px;
            padding-left: 12px;
         }
         .phone-input-container .PhoneInputInput {
            flex: 1;
            background: transparent;
            border: none;
            color: var(--clr-text-primary);
            font-size: 0.9rem;
            outline: none;
            padding: 12px 12px 12px 0;
            font-family: inherit;
         }
         .phone-input-container .PhoneInputInput:focus {
            outline: none;
         }
         .phone-input-container {
            background: var(--clr-bg-deep);
            border: 1px solid var(--clr-border);
            border-radius: var(--radius-sm);
            transition: border-color var(--transition-base), box-shadow var(--transition-base);
         }
         .phone-input-container:focus-within {
            border-color: var(--clr-primary);
            box-shadow: 0 0 0 3px var(--clr-primary-glow);
         }
       `}</style>
    </div>
  );
}
