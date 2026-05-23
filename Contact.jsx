import { useState } from 'react';
import Button from '../components/Button';
import ToastContainer from '../components/ToastContainer';
import useToast from '../hooks/useToast';
import styles from './Contact.module.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;
const MAX_MSG = 500;
const SUBJECTS = ['General Inquiry','Trip Planning Help','Booking Issue','Partnership','Feedback','Other'];

function validate(f) {
  const e = {};
  if (!f.name.trim())                          e.name    = 'Name is required.';
  else if (f.name.trim().length < 2)           e.name    = 'Name must be at least 2 characters.';
  if (!f.email.trim())                         e.email   = 'Email is required.';
  else if (!EMAIL_REGEX.test(f.email))         e.email   = 'Please enter a valid email.';
  if (!f.phone.trim())                         e.phone   = 'Phone number is required.';
  else if (!PHONE_REGEX.test(f.phone.trim()))  e.phone   = 'Phone must be exactly 10 digits.';
  if (!f.subject)                              e.subject = 'Please select a subject.';
  if (!f.message.trim())                       e.message = 'Message is required.';
  else if (f.message.trim().length < 20)       e.message = `Min 20 characters (${f.message.trim().length} entered).`;
  return e;
}

function Contact() {
  const INIT = { name:'', email:'', phone:'', subject:'', message:'' };
  const [fields,  setFields]  = useState(INIT);
  const [errors,  setErrors]  = useState({});
  const [touched, setTouched] = useState({});
  const { toasts, showToast, removeToast } = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...fields, [name]: value };
    setFields(updated);
    if (touched[name]) setErrors(validate(updated));
  };
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((p) => ({ ...p, [name]: true }));
    setErrors(validate(fields));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = Object.fromEntries(Object.keys(INIT).map((k) => [k, true]));
    setTouched(allTouched);
    const errs = validate(fields);
    setErrors(errs);
    if (Object.keys(errs).length > 0) { showToast('Please fix the errors before submitting.', 'error'); return; }
    console.log('Contact Form submitted:', fields);
    showToast(`Message sent! We will get back to you soon, ${fields.name.split(' ')[0]} 🎉`, 'success', 4000);
    setFields(INIT); setTouched({}); setErrors({});
  };

  const errs    = validate(fields);
  const isValid = Object.keys(errs).length === 0 && Object.values(fields).every(Boolean);
  const msgPct  = Math.min(100, (fields.message.trim().length / 20) * 100);
  const charLeft = MAX_MSG - fields.message.length;

  const fieldCls = (name) => `${styles.input} ${errors[name] && touched[name] ? styles.inputError : ''} ${!errors[name] && touched[name] && fields[name] ? styles.inputValid : ''}`;

  return (
    <>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      <div className={styles.hero}>
        <h1 className={styles.title}>Get in <span className={styles.accent}>Touch</span></h1>
        <p className={styles.sub}>Questions, feedback, or just to say hi — we would love to hear from you!</p>
      </div>
      <div className={styles.wrap}>
        <div className={styles.info}>
          <p className={styles.infoText}>Whether you are planning your first trip or your fiftieth, our team is here every step of the way.</p>
          {[{icon:'📧',label:'Email',value:'hello@wanderscape.com'},{icon:'📞',label:'Phone',value:'+91 98765 43210'},{icon:'📍',label:'Office',value:'Pune, Maharashtra, India'}].map((item)=>(
            <div className={styles.infoItem} key={item.label}>
              <div className={styles.infoIcon}>{item.icon}</div>
              <div><strong className={styles.infoLabel}>{item.label}</strong><span className={styles.infoVal}>{item.value}</span></div>
            </div>
          ))}
        </div>
        <div className={styles.formBox}>
          <h3 className={styles.formTitle}>Send us a Message</h3>
          <form onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="name">YOUR NAME</label>
              <input className={fieldCls('name')} id="name" name="name" type="text" placeholder="e.g. Rahul Sharma" value={fields.name} onChange={handleChange} onBlur={handleBlur} />
              {errors.name && touched.name && <span className={styles.errorMsg}>⚠ {errors.name}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="email">EMAIL ADDRESS</label>
              <input className={fieldCls('email')} id="email" name="email" type="email" placeholder="e.g. rahul@email.com" value={fields.email} onChange={handleChange} onBlur={handleBlur} />
              {errors.email && touched.email && <span className={styles.errorMsg}>⚠ {errors.email}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="phone">PHONE NUMBER</label>
              <input className={fieldCls('phone')} id="phone" name="phone" type="tel" placeholder="10-digit number e.g. 9876543210" value={fields.phone} onChange={handleChange} onBlur={handleBlur} maxLength={10} />
              {errors.phone && touched.phone && <span className={styles.errorMsg}>⚠ {errors.phone}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="subject">SUBJECT</label>
              <select className={fieldCls('subject')} id="subject" name="subject" value={fields.subject} onChange={handleChange} onBlur={handleBlur}>
                <option value="">Select a subject...</option>
                {SUBJECTS.map((s)=><option key={s} value={s}>{s}</option>)}
              </select>
              {errors.subject && touched.subject && <span className={styles.errorMsg}>⚠ {errors.subject}</span>}
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="message">
                MESSAGE <span className={`${styles.charCount} ${charLeft < 50 ? styles.charWarn : ''}`}>{fields.message.length}/{MAX_MSG}</span>
              </label>
              <textarea className={`${fieldCls('message')} ${styles.textarea}`} id="message" name="message" placeholder="Write your message here... (min 20 characters)" value={fields.message} onChange={handleChange} onBlur={handleBlur} rows={5} maxLength={MAX_MSG} />
              <div className={styles.progressWrap}><div className={`${styles.progressBar} ${fields.message.trim().length >= 20 ? styles.progressDone : ''}`} style={{width:`${msgPct}%`}} /></div>
              {errors.message && touched.message && <span className={styles.errorMsg}>⚠ {errors.message}</span>}
            </div>
            <Button text={isValid ? 'Send Message ✈' : 'Fill all fields to send'} variant="primary" size="lg" fullWidth disabled={!isValid} />
          </form>
        </div>
      </div>
    </>
  );
}
export default Contact;
