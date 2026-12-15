import { FormEvent, useState } from "react";
import { Experience } from "../../data/ResumeData";
import { EditorialButton } from "../atoms/EditorialButton";
import { SectionHeader } from "../atoms/SectionHeader";

interface ContactSectionProps {
  experiences: Experience[];
  email: string;
  onDownloadResume: () => void;
  copy: {
    sec5Kicker: string;
    sec5Title: string;
    btnDownloadCv: string;
    expTimeline: string;
    sendMsgTitle: string;
    lblEmail: string;
    lblMessage: string;
    btnTransmit: string;
    msgPlaceholder: string;
    sentNotice: string;
    viewAllBtn?: string;
  };
  onViewAll?: () => void;
}

function getCompanyInitials(company: string): string {
  const words = company
    .replace(/^PT\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function ContactSection({
  experiences,
  email,
  onDownloadResume,
  copy,
  onViewAll,
}: ContactSectionProps) {
  const [senderEmail, setSenderEmail] = useState("");
  const [messageBody, setMessageBody] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderEmail}`);
    const body = encodeURIComponent(messageBody);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
  };

  return (
    <section id="sec-contact" className="ed-section no-border">
      <div className="ed-sec-header">
        <div>
          <span className="font-editorial-mono ed-sec-kicker">{copy.sec5Kicker}</span>
          <h2 className="font-editorial-serif">{copy.sec5Title}</h2>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {copy.viewAllBtn && onViewAll && (
            <EditorialButton variant="ghost" onClick={onViewAll}>
              {copy.viewAllBtn}
            </EditorialButton>
          )}
          <EditorialButton variant="solid" onClick={onDownloadResume}>
            {copy.btnDownloadCv}
          </EditorialButton>
        </div>
      </div>

      <div className="ed-contact-grid">
        <div>
          <div
            className="font-editorial-mono"
            style={{ color: "var(--accent)", marginBottom: "14px" }}
          >
            {copy.expTimeline}
          </div>
          <div className="ed-exp-list">
            {experiences.map((exp) => {
              const isCurrent = /present/i.test(exp.period);
              return (
                <article key={`${exp.company}-${exp.role}`} className="ed-exp-card">
                  <div className="ed-exp-badge" aria-hidden="true">
                    {getCompanyInitials(exp.company)}
                  </div>
                  <div>
                    <h3 className="ed-exp-role">{exp.role}</h3>
                    <div className="ed-exp-company">{exp.company}</div>
                    <div className="ed-exp-period font-editorial-mono">
                      {isCurrent && <span className="ed-exp-present-dot" />}
                      <span>{exp.period}</span>
                    </div>
                    <p className="ed-exp-desc">{exp.description}</p>
                    {exp.techStack && exp.techStack.length > 0 && (
                      <div className="ed-exp-tags">
                        {exp.techStack.map((tech) => (
                          <span key={tech} className="ed-exp-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <form className="ed-form-box" onSubmit={handleSubmit}>
          <div className="font-editorial-mono" style={{ marginBottom: "14px" }}>
            {copy.sendMsgTitle}
          </div>
          <div className="ed-field">
            <label className="font-editorial-mono" htmlFor="ed-email">
              {copy.lblEmail}
            </label>
            <input
              id="ed-email"
              type="email"
              placeholder="name@company.com"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              required
            />
          </div>
          <div className="ed-field">
            <label className="font-editorial-mono" htmlFor="ed-msg">
              {copy.lblMessage}
            </label>
            <textarea
              id="ed-msg"
              rows={3}
              placeholder={copy.msgPlaceholder}
              value={messageBody}
              onChange={(e) => setMessageBody(e.target.value)}
              required
            />
          </div>
          <EditorialButton type="submit" variant="solid">
            {copy.btnTransmit}
          </EditorialButton>
          {sentNotice && (
            <p style={{ marginTop: "10px", fontSize: "12px", color: "var(--accent)" }}>
              {copy.sentNotice}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
