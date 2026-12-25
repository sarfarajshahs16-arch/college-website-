import { useState, type FormEvent } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { ADMISSION_STEPS, COLLEGE_INFO, PROGRAM_OPTIONS } from '../data/collegeData';
import {
  generateInquiryRef,
  validateInquiry,
  type InquiryFormValues,
  type InquiryValidationErrors,
} from '../utils/collegeFilters';

interface SubmittedRecord extends InquiryFormValues {
  referenceId: string;
  submittedAt: string;
}

const STORAGE_KEY = 'vivekanand-admission-inquiries-v1';

export function AdmissionsSection() {
  const [values, setValues] = useState<InquiryFormValues>({
    fullName: '',
    email: '',
    phone: '',
    program: '',
    message: '',
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedRecord | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateInquiry(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const now = Date.now();
    const record: SubmittedRecord = {
      ...values,
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      message: values.message.trim(),
      referenceId: generateInquiryRef(now, values.fullName),
      submittedAt: new Date(now).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      const next = Array.isArray(existing) ? [record, ...existing].slice(0, 10) : [record];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage restrictions
    }

    setSubmitted(record);
    setValues({ fullName: '', email: '', phone: '', program: '', message: '' });
  };

  return (
    <section id="admissions" className="py-20 sm:py-28 bg-[#050912] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Admission Process */}
          <div className="lg:col-span-6">
            <p className="text-xs font-mono tracking-[0.2em] text-[#38BDF8]">
              06. ADMISSIONS
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
              Merit-based enrollment aligned with BAMU schedules
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9FB0C8]">
              Admissions across Undergraduate (B.A., B.Com., B.Sc., BBA, BCA, B.Voc.) and Postgraduate (M.A., M.Sc., M.Com., MMS) programs follow the academic calendar of {COLLEGE_INFO.affiliation}.
            </p>

            <ol className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
              {ADMISSION_STEPS.map((item) => (
                <li key={item.step} className="py-5 flex gap-5">
                  <span className="font-mono text-xs text-[#38BDF8] pt-1 shrink-0 tabular-nums">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-medium text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#9FB0C8]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: Validated Admission Inquiry Form */}
          <div className="lg:col-span-6 optic-panel optic-specular-top rounded-xl p-6 sm:p-10">
            <h3 className="font-display text-2xl font-semibold text-white">
              Admission Inquiry
            </h3>
            <p className="mt-1.5 text-sm text-[#9FB0C8]">
              Request eligibility criteria, fee structures, or counseling dates from our campus office.
            </p>

            {submitted ? (
              <div className="mt-8 p-6 rounded-lg bg-[#0D213D]/65 border border-[#38BDF8]/35">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-lg font-semibold text-white">
                      Inquiry Saved Locally
                    </h4>
                    <p className="mt-1 text-sm text-[#CBD5E1]">
                      Thank you, {submitted.fullName}. Your inquiry for{' '}
                      <span className="text-white font-medium">{submitted.program}</span> has been recorded with reference{' '}
                      <span className="font-mono text-[#BAE6FD]">{submitted.referenceId}</span>.
                    </p>
                    <p className="mt-3 text-xs text-[#9FB0C8]">
                      To submit officially, please visit {COLLEGE_INFO.websiteDisplay} or call {COLLEGE_INFO.phones[0]}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="mt-5 px-4 py-2 text-xs font-semibold text-[#03060D] bg-white hover:bg-[#BAE6FD] rounded-md transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div>
                  <label htmlFor="inq-name" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, fullName: e.target.value }));
                      if (errors.fullName) setErrors((err) => ({ ...err, fullName: undefined }));
                    }}
                    placeholder="e.g. Rohan Deshmukh"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#060C18] border border-white/15 rounded-md text-white placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none transition-colors"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-300" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="inq-email" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, email: e.target.value }));
                        if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                      }}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#060C18] border border-white/15 rounded-md text-white placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-300" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="inq-phone" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                      Mobile Number
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, phone: e.target.value }));
                        if (errors.phone) setErrors((err) => ({ ...err, phone: undefined }));
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#060C18] border border-white/15 rounded-md text-white placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none transition-colors"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-300" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="inq-program" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                    Program of Interest
                  </label>
                  <select
                    id="inq-program"
                    value={values.program}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, program: e.target.value }));
                      if (errors.program) setErrors((err) => ({ ...err, program: undefined }));
                    }}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#060C18] border border-white/15 rounded-md text-white focus:border-[#38BDF8] focus:outline-none transition-colors"
                  >
                    <option value="">Select a course or stream</option>
                    {PROGRAM_OPTIONS.map((prog) => (
                      <option key={prog} value={prog}>
                        {prog}
                      </option>
                    ))}
                  </select>
                  {errors.program && (
                    <p className="mt-1.5 text-xs text-red-300" role="alert">
                      {errors.program}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="inq-message" className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                    Message (Optional)
                  </label>
                  <textarea
                    id="inq-message"
                    rows={3}
                    value={values.message}
                    onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                    placeholder="Ask about cutoff dates, documents, or hostel guidance..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#060C18] border border-white/15 rounded-md text-white placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#03060D] bg-white hover:bg-[#BAE6FD] rounded-md transition-colors cursor-pointer"
                >
                  <span>Submit Admission Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
