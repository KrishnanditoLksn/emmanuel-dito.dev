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
            style={{ color: "var(--muted)", marginBottom: "12px" }}
          >
            {copy.expTimeline}
          </div>
          {experiences.map((exp) => (
            <div key={`${exp.company}-${exp.role}`} className="ed-cv-item">
              <div>
                <strong>{exp.role}</strong>
                <div style={{ fontSize: "12px", color: "var(--muted)" }}>
                  {exp.company}
                </div>
              </div>
              <span className="font-editorial-mono">{exp.period}</span>
            </div>
          ))}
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
