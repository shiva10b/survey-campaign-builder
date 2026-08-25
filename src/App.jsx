import { useMemo, useState } from "react";
import "./App.css";

const defaultQuestion = (number) => ({
  title: `How satisfied are you with our service?`,
  subtitle: `Please select the option that best describes your experience.`,
  options: ["Very satisfied", "Satisfied", "Neutral", "Dissatisfied"],
  comments: false,
  logic: false,
  condition: "",
  redirect: "Next question",
  buttonText: "Continue",
});

const initialStyle = {
  background: "#ffffff",
  radiusTL: 18,
  radiusTR: 18,
  radiusBL: 18,
  radiusBR: 18,
  backdrop: "#000000",
  backdropOpacity: 0.35,

  titleColor: "#18181b",
  titleFont: "Inter",
  titleSize: 22,
  titleWeight: 600,
  titleStyle: "normal",
  titleAlign: "left",
  titleMT: 0,
  titleMB: 10,
  titleML: 0,
  titleMR: 0,

  subtitleColor: "#71717a",
  subtitleFont: "Inter",
  subtitleSize: 13,
  subtitleWeight: 400,
  subtitleStyle: "normal",
  subtitleAlign: "left",
  subtitleMT: 0,
  subtitleMB: 18,
  subtitleML: 0,
  subtitleMR: 0,

  optionLayout: "radio",
  optionHeight: 42,
  bulletSpacing: 8,
  optionSpacing: 8,
  optionRadius: 9,

  selectedBorder: "#18181b",
  selectedText: "#18181b",
  selectedBackground: "#f4f4f5",
  selectedBorderWidth: 1,

  unselectedBorder: "#e4e4e7",
  unselectedText: "#3f3f46",
  unselectedBackground: "#ffffff",
  unselectedBorderWidth: 1,

  commentBorder: "#d4d4d8",
  commentText: "#3f3f46",
  commentBackground: "#ffffff",
  commentBorderWidth: 1,
  commentFont: "Inter",
  commentSize: 13,
  commentWeight: 400,
  commentStyle: "normal",
  commentAlign: "left",

  ctaFullWidth: true,
  ctaBorder: "#18181b",
  ctaText: "#ffffff",
  ctaBackground: "#18181b",
  ctaFont: "Inter",
  ctaSize: 13,
  ctaStyle: "normal",
  ctaHeight: 42,
  ctaWidth: 150,
  ctaBorderWidth: 1,
  ctaRadiusTL: 9,
  ctaRadiusTR: 9,
  ctaRadiusBL: 9,
  ctaRadiusBR: 9,
  ctaAlign: "center",
  ctaMT: 20,
  ctaMB: 0,
  ctaML: 0,
  ctaMR: 0,

  crossEnabled: true,
  crossStyle: "circle",
  crossColor: "#52525b",
  crossFill: "#f4f4f5",
  crossStroke: "#e4e4e7",
  crossSize: 28,
  crossMT: 10,
  crossMB: 0,
  crossML: 0,
  crossMR: 0,

  thankTitleColor: "#18181b",
  thankTitleFont: "Inter",
  thankTitleSize: 23,
  thankTitleStyle: "normal",
  thankTitleAlign: "center",
  thankTitleMT: 0,
  thankTitleMB: 10,
  thankTitleML: 0,
  thankTitleMR: 0,

  thankSubtitleColor: "#71717a",
  thankSubtitleFont: "Inter",
  thankSubtitleSize: 13,
  thankSubtitleStyle: "normal",
  thankSubtitleAlign: "center",
  thankSubtitleMT: 0,
  thankSubtitleMB: 18,
  thankSubtitleML: 0,
  thankSubtitleMR: 0,

  imageWidth: 120,
  imageHeight: 90,
  imageMT: 0,
  imageMB: 18,
  imageML: 0,
  imageMR: 0,

  thankFullWidth: true,
  thankBorder: "#18181b",
  thankText: "#ffffff",
  thankBackground: "#18181b",
  thankFont: "Inter",
  thankSize: 13,
  thankStyle: "normal",
  thankHeight: 42,
  thankWidth: 150,
  thankBorderWidth: 1,
  thankRadius: 9,
  thankAlign: "center",
  thankMT: 15,
  thankMB: 0,
  thankML: 0,
  thankMR: 0,
};

function App() {
  const [activeTab, setActiveTab] = useState("Content");
  const [pages, setPages] = useState(2);
  const [questions, setQuestions] = useState([
    defaultQuestion(1),
    defaultQuestion(2),
  ]);
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [showThankYou, setShowThankYou] = useState(true);
  const [previewQuestion, setPreviewQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [thankMedia, setThankMedia] = useState(null);
  const [style, setStyle] = useState(initialStyle);

  const currentQuestion = questions[activeQuestion] || questions[0];

  const updateStyle = (key, value) => {
    setStyle((prev) => ({ ...prev, [key]: value }));
  };

  const updateQuestion = (key, value) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === activeQuestion ? { ...q, [key]: value } : q
      )
    );
  };

  const changePages = (value) => {
    let count = Number(value);

    if (!Number.isFinite(count)) count = 1;
    count = Math.max(1, Math.min(20, Math.floor(count)));

    setPages(count);

    setQuestions((prev) => {
      const next = [...prev];

      while (next.length < count) {
        next.push(defaultQuestion(next.length + 1));
      }

      return next.slice(0, count);
    });

    if (activeQuestion >= count) {
      setActiveQuestion(count - 1);
    }

    if (previewQuestion >= count) {
      setPreviewQuestion(count - 1);
    }
  };

  const addOption = () => {
    updateQuestion("options", [...currentQuestion.options, `Option ${currentQuestion.options.length + 1}`]);
  };

  const deleteOption = (index) => {
    if (currentQuestion.options.length <= 2) return;

    updateQuestion(
      "options",
      currentQuestion.options.filter((_, i) => i !== index)
    );
  };

  const updateOption = (index, value) => {
    const options = [...currentQuestion.options];
    options[index] = value;
    updateQuestion("options", options);
  };

  const goNext = () => {
    if (previewQuestion < pages - 1) {
      setPreviewQuestion((p) => p + 1);
      setSelectedOption(null);
    } else if (showThankYou) {
      setPreviewQuestion(pages);
    }
  };

  const goPrevious = () => {
    if (previewQuestion > 0 && previewQuestion <= pages) {
      setPreviewQuestion((p) => p - 1);
      setSelectedOption(null);
    }
  };

  const previewQuestionData = questions[previewQuestion];

  const phoneStyle = useMemo(
    () => ({
      background: style.background,
      borderRadius: `${style.radiusTL}px ${style.radiusTR}px ${style.radiusBR}px ${style.radiusBL}px`,
    }),
    [style]
  );

  const titleStyle = {
    color: style.titleColor,
    fontFamily: style.titleFont,
    fontSize: `${style.titleSize}px`,
    fontWeight: style.titleWeight,
    fontStyle: style.titleStyle === "italic" ? "italic" : "normal",
    textDecoration: style.titleStyle === "underline" ? "underline" : "none",
    textAlign: style.titleAlign,
    margin: `${style.titleMT}px ${style.titleMR}px ${style.titleMB}px ${style.titleML}px`,
  };

  const subtitleStyle = {
    color: style.subtitleColor,
    fontFamily: style.subtitleFont,
    fontSize: `${style.subtitleSize}px`,
    fontWeight: style.subtitleWeight,
    fontStyle: style.subtitleStyle === "italic" ? "italic" : "normal",
    textDecoration:
      style.subtitleStyle === "underline" ? "underline" : "none",
    textAlign: style.subtitleAlign,
    margin: `${style.subtitleMT}px ${style.subtitleMR}px ${style.subtitleMB}px ${style.subtitleML}px`,
  };

  const renderContent = () => (
    <>
      <Section
        title="Introduction Page"
        description="Configure your survey structure"
        badge="01"
      >
        <Field label="Number of Survey Pages">
          <div className="number-control">
            <input
              type="number"
              min="1"
              max="20"
              value={pages}
              onChange={(e) => changePages(e.target.value)}
            />
            <div className="number-arrows">
              <button onClick={() => changePages(pages + 1)}>▲</button>
              <button onClick={() => changePages(pages - 1)}>▼</button>
            </div>
          </div>
          <Hint>Each survey page represents one question.</Hint>
        </Field>
      </Section>

      <Section
        title="Question Pages"
        description={`${pages} question${pages > 1 ? "s" : ""} configured`}
        badge="02"
      >
        <div className="question-tabs">
          {questions.map((_, index) => (
            <button
              key={index}
              className={activeQuestion === index ? "selected" : ""}
              onClick={() => setActiveQuestion(index)}
            >
              Question {index + 1}
            </button>
          ))}
        </div>

        <Field label="Question Title">
          <input
            value={currentQuestion.title}
            onChange={(e) => updateQuestion("title", e.target.value)}
          />
        </Field>

        <Field label="Question Description">
          <textarea
            value={currentQuestion.subtitle}
            onChange={(e) => updateQuestion("subtitle", e.target.value)}
          />
        </Field>

        <Field label="Options">
          {currentQuestion.options.map((option, index) => (
            <div className="option-row" key={index}>
              <span className="option-index">{index + 1}</span>
              <input
                value={option}
                onChange={(e) => updateOption(index, e.target.value)}
              />
              <button
                className="delete-option"
                disabled={currentQuestion.options.length <= 2}
                onClick={() => deleteOption(index)}
              >
                ×
              </button>
            </div>
          ))}

          <button className="add-option" onClick={addOption}>
            + Add Option
          </button>
        </Field>

        <div className="toggle-card">
          <div>
            <strong>Additional Comments</strong>
            <span>Allow respondents to leave a comment</span>
          </div>
          <Toggle
            checked={currentQuestion.comments}
            onChange={(value) => updateQuestion("comments", value)}
          />
        </div>

        <div className="logic-box">
          <div className="logic-title">
            <div>
              <strong>Conditional Logic</strong>
              <span>Configure a simple redirect rule</span>
            </div>
            <Toggle
              checked={currentQuestion.logic}
              onChange={(value) => updateQuestion("logic", value)}
            />
          </div>

          {currentQuestion.logic && (
            <div className="logic-fields">
              <Field label="If selected option">
                <select
                  value={currentQuestion.condition}
                  onChange={(e) =>
                    updateQuestion("condition", e.target.value)
                  }
                >
                  <option value="">Select option</option>
                  {currentQuestion.options.map((o, i) => (
                    <option key={i}>{o}</option>
                  ))}
                </select>
              </Field>

              <Field label="Then redirect to">
                <select
                  value={currentQuestion.redirect}
                  onChange={(e) =>
                    updateQuestion("redirect", e.target.value)
                  }
                >
                  <option>Next question</option>
                  <option>Thank You page</option>
                  <option>External URL</option>
                </select>
              </Field>
            </div>
          )}
        </div>

        <Field label="Submit Button Text">
          <input
            value={currentQuestion.buttonText}
            onChange={(e) => updateQuestion("buttonText", e.target.value)}
          />
        </Field>
      </Section>

      <Section
        title="Thank You Page"
        description="Configure what respondents see after completion"
        badge="03"
      >
        <div className="toggle-card">
          <div>
            <strong>Enable Thank You Page</strong>
            <span>Show a completion screen after the survey</span>
          </div>
          <Toggle checked={showThankYou} onChange={setShowThankYou} />
        </div>

        {showThankYou && (
          <>
            <Field label="Upload Media">
              <input
                type="file"
                accept=".png,.jpg,.jpeg,.gif,.json,.lottie"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  setThankMedia({
                    url: URL.createObjectURL(file),
                    name: file.name,
                    type: file.type,
                  });
                }}
              />
              <Hint>PNG, JPG, JPEG, GIF or Lottie</Hint>
            </Field>

            <Field label="Thank You Title">
              <input
                value={style.thankTitleText || "Thank you!"}
                onChange={(e) =>
                  updateStyle("thankTitleText", e.target.value)
                }
              />
            </Field>

            <Field label="Thank You Description">
              <textarea
                value={
                  style.thankSubtitleText ||
                  "Your response has been submitted successfully."
                }
                onChange={(e) =>
                  updateStyle("thankSubtitleText", e.target.value)
                }
              />
            </Field>

            <Field label="CTA Button Text">
              <input
                value={style.thankButtonText || "Done"}
                onChange={(e) =>
                  updateStyle("thankButtonText", e.target.value)
                }
              />
            </Field>

            <Field label="Redirect">
              <select
                value={style.redirect || "URL"}
                onChange={(e) => updateStyle("redirect", e.target.value)}
              >
                <option>URL</option>
                <option>Close Survey</option>
                <option>Dashboard</option>
              </select>
            </Field>
          </>
        )}
      </Section>
    </>
  );

  const renderStyling = () => (
    <>
      <StyleSection title="Appearance">
        <Two>
          <ColorField
            label="Background Color"
            value={style.background}
            onChange={(v) => updateStyle("background", v)}
          />
          <RangeField
            label="Corner Radius"
            value={style.radiusTL}
            min={0}
            max={40}
            onChange={(v) => {
              updateStyle("radiusTL", v);
              updateStyle("radiusTR", v);
              updateStyle("radiusBL", v);
              updateStyle("radiusBR", v);
            }}
          />
        </Two>

        <Two>
          <ColorField
            label="Backdrop Color"
            value={style.backdrop}
            onChange={(v) => updateStyle("backdrop", v)}
          />
          <RangeField
            label="Backdrop Opacity"
            value={style.backdropOpacity}
            min={0}
            max={1}
            step={0.05}
            onChange={(v) => updateStyle("backdropOpacity", v)}
          />
        </Two>
      </StyleSection>

      <StyleSection title="Question Title Styling">
        <Two>
          <ColorField
            label="Color"
            value={style.titleColor}
            onChange={(v) => updateStyle("titleColor", v)}
          />
          <SelectField
            label="Font"
            value={style.titleFont}
            options={["Inter", "Arial", "Georgia", "monospace"]}
            onChange={(v) => updateStyle("titleFont", v)}
          />
        </Two>
        <Two>
          <RangeField
            label="Font Size"
            value={style.titleSize}
            min={12}
            max={40}
            onChange={(v) => updateStyle("titleSize", v)}
          />
          <SelectField
            label="Weight"
            value={String(style.titleWeight)}
            options={["400", "500", "600", "700"]}
            onChange={(v) => updateStyle("titleWeight", Number(v))}
          />
        </Two>
        <StyleButtons
          label="Style"
          value={style.titleStyle}
          options={["normal", "italic", "underline"]}
          onChange={(v) => updateStyle("titleStyle", v)}
        />
        <StyleButtons
          label="Alignment"
          value={style.titleAlign}
          options={["left", "center", "right"]}
          onChange={(v) => updateStyle("titleAlign", v)}
        />
      </StyleSection>

      <StyleSection title="Subtitle Styling">
        <Two>
          <ColorField
            label="Color"
            value={style.subtitleColor}
            onChange={(v) => updateStyle("subtitleColor", v)}
          />
          <SelectField
            label="Font"
            value={style.subtitleFont}
            options={["Inter", "Arial", "Georgia", "monospace"]}
            onChange={(v) => updateStyle("subtitleFont", v)}
          />
        </Two>
        <Two>
          <RangeField
            label="Font Size"
            value={style.subtitleSize}
            min={8}
            max={24}
            onChange={(v) => updateStyle("subtitleSize", v)}
          />
          <SelectField
            label="Weight"
            value={String(style.subtitleWeight)}
            options={["400", "500", "600", "700"]}
            onChange={(v) => updateStyle("subtitleWeight", Number(v))}
          />
        </Two>
        <StyleButtons
          label="Style"
          value={style.subtitleStyle}
          options={["normal", "italic", "underline"]}
          onChange={(v) => updateStyle("subtitleStyle", v)}
        />
        <StyleButtons
          label="Alignment"
          value={style.subtitleAlign}
          options={["left", "center", "right"]}
          onChange={(v) => updateStyle("subtitleAlign", v)}
        />
      </StyleSection>

      <StyleSection title="Option List Style">
        <StyleButtons
          label="Option Layout"
          value={style.optionLayout}
          options={["radio", "checkbox", "filled", "alternative"]}
          onChange={(v) => updateStyle("optionLayout", v)}
        />
        <Two>
          <RangeField
            label="Option Height"
            value={style.optionHeight}
            min={30}
            max={70}
            onChange={(v) => updateStyle("optionHeight", v)}
          />
          <RangeField
            label="Option Spacing"
            value={style.optionSpacing}
            min={2}
            max={20}
            onChange={(v) => updateStyle("optionSpacing", v)}
          />
        </Two>
        <RangeField
          label="Corner Radius"
          value={style.optionRadius}
          min={0}
          max={30}
          onChange={(v) => updateStyle("optionRadius", v)}
        />
      </StyleSection>

      <StyleSection title="Selected Option Styling">
        <Two>
          <ColorField
            label="Border Color"
            value={style.selectedBorder}
            onChange={(v) => updateStyle("selectedBorder", v)}
          />
          <ColorField
            label="Text Color"
            value={style.selectedText}
            onChange={(v) => updateStyle("selectedText", v)}
          />
        </Two>
        <Two>
          <ColorField
            label="Background"
            value={style.selectedBackground}
            onChange={(v) => updateStyle("selectedBackground", v)}
          />
          <RangeField
            label="Border Width"
            value={style.selectedBorderWidth}
            min={0}
            max={5}
            onChange={(v) => updateStyle("selectedBorderWidth", v)}
          />
        </Two>
      </StyleSection>

      <StyleSection title="Unselected Option Styling">
        <Two>
          <ColorField
            label="Border Color"
            value={style.unselectedBorder}
            onChange={(v) => updateStyle("unselectedBorder", v)}
          />
          <ColorField
            label="Text Color"
            value={style.unselectedText}
            onChange={(v) => updateStyle("unselectedText", v)}
          />
        </Two>
        <Two>
          <ColorField
            label="Background"
            value={style.unselectedBackground}
            onChange={(v) => updateStyle("unselectedBackground", v)}
          />
          <RangeField
            label="Border Width"
            value={style.unselectedBorderWidth}
            min={0}
            max={5}
            onChange={(v) => updateStyle("unselectedBorderWidth", v)}
          />
        </Two>
      </StyleSection>

      <StyleSection title="Additional Comment Styling">
        <Two>
          <ColorField
            label="Border Color"
            value={style.commentBorder}
            onChange={(v) => updateStyle("commentBorder", v)}
          />
          <ColorField
            label="Text Color"
            value={style.commentText}
            onChange={(v) => updateStyle("commentText", v)}
          />
        </Two>
        <Two>
          <ColorField
            label="Background"
            value={style.commentBackground}
            onChange={(v) => updateStyle("commentBackground", v)}
          />
          <RangeField
            label="Border Width"
            value={style.commentBorderWidth}
            min={0}
            max={5}
            onChange={(v) => updateStyle("commentBorderWidth", v)}
          />
        </Two>
      </StyleSection>

      <StyleSection title="CTA Button Styling">
        <div className="toggle-card compact">
          <strong>Occupy Full Width</strong>
          <Toggle
            checked={style.ctaFullWidth}
            onChange={(v) => updateStyle("ctaFullWidth", v)}
          />
        </div>

        <Two>
          <ColorField
            label="Background"
            value={style.ctaBackground}
            onChange={(v) => updateStyle("ctaBackground", v)}
          />
          <ColorField
            label="Text"
            value={style.ctaText}
            onChange={(v) => updateStyle("ctaText", v)}
          />
        </Two>

        <Two>
          <RangeField
            label="Height"
            value={style.ctaHeight}
            min={30}
            max={70}
            onChange={(v) => updateStyle("ctaHeight", v)}
          />
          <RangeField
            label="Width"
            value={style.ctaWidth}
            min={80}
            max={250}
            onChange={(v) => updateStyle("ctaWidth", v)}
          />
        </Two>

        <RangeField
          label="Border Radius"
          value={style.ctaRadiusTL}
          min={0}
          max={30}
          onChange={(v) => {
            updateStyle("ctaRadiusTL", v);
            updateStyle("ctaRadiusTR", v);
            updateStyle("ctaRadiusBL", v);
            updateStyle("ctaRadiusBR", v);
          }}
        />

        <StyleButtons
          label="Alignment"
          value={style.ctaAlign}
          options={["left", "center", "right"]}
          onChange={(v) => updateStyle("ctaAlign", v)}
        />
      </StyleSection>

      <StyleSection title="Cross Button Styling">
        <div className="toggle-card compact">
          <strong>Enable Cross Button</strong>
          <Toggle
            checked={style.crossEnabled}
            onChange={(v) => updateStyle("crossEnabled", v)}
          />
        </div>

        <StyleButtons
          label="Cross Style"
          value={style.crossStyle}
          options={["circle", "square", "minimal"]}
          onChange={(v) => updateStyle("crossStyle", v)}
        />

        <Two>
          <ColorField
            label="Cross Color"
            value={style.crossColor}
            onChange={(v) => updateStyle("crossColor", v)}
          />
          <ColorField
            label="Fill Color"
            value={style.crossFill}
            onChange={(v) => updateStyle("crossFill", v)}
          />
        </Two>

        <RangeField
          label="Size"
          value={style.crossSize}
          min={18}
          max={50}
          onChange={(v) => updateStyle("crossSize", v)}
        />
      </StyleSection>

      <StyleSection title="Thank You Page Styling">
        <Two>
          <ColorField
            label="Title Color"
            value={style.thankTitleColor}
            onChange={(v) => updateStyle("thankTitleColor", v)}
          />
          <RangeField
            label="Title Size"
            value={style.thankTitleSize}
            min={14}
            max={40}
            onChange={(v) => updateStyle("thankTitleSize", v)}
          />
        </Two>

        <StyleButtons
          label="Title Alignment"
          value={style.thankTitleAlign}
          options={["left", "center", "right"]}
          onChange={(v) => updateStyle("thankTitleAlign", v)}
        />

        <Two>
          <ColorField
            label="Subtitle Color"
            value={style.thankSubtitleColor}
            onChange={(v) => updateStyle("thankSubtitleColor", v)}
          />
          <RangeField
            label="Subtitle Size"
            value={style.thankSubtitleSize}
            min={9}
            max={24}
            onChange={(v) => updateStyle("thankSubtitleSize", v)}
          />
        </Two>

        <Two>
          <RangeField
            label="Image Width"
            value={style.imageWidth}
            min={40}
            max={200}
            onChange={(v) => updateStyle("imageWidth", v)}
          />
          <RangeField
            label="Image Height"
            value={style.imageHeight}
            min={40}
            max={180}
            onChange={(v) => updateStyle("imageHeight", v)}
          />
        </Two>
      </StyleSection>

      <StyleSection title="Thank You Button Styling">
        <div className="toggle-card compact">
          <strong>Full Width</strong>
          <Toggle
            checked={style.thankFullWidth}
            onChange={(v) => updateStyle("thankFullWidth", v)}
          />
        </div>

        <Two>
          <ColorField
            label="Background"
            value={style.thankBackground}
            onChange={(v) => updateStyle("thankBackground", v)}
          />
          <ColorField
            label="Text"
            value={style.thankText}
            onChange={(v) => updateStyle("thankText", v)}
          />
        </Two>

        <Two>
          <RangeField
            label="Height"
            value={style.thankHeight}
            min={30}
            max={70}
            onChange={(v) => updateStyle("thankHeight", v)}
          />
          <RangeField
            label="Width"
            value={style.thankWidth}
            min={80}
            max={250}
            onChange={(v) => updateStyle("thankWidth", v)}
          />
        </Two>

        <RangeField
          label="Corner Radius"
          value={style.thankRadius}
          min={0}
          max={30}
          onChange={(v) => updateStyle("thankRadius", v)}
        />
      </StyleSection>
    </>
  );

  const renderPreview = () => {
    const isThankYou = previewQuestion >= pages;

    if (isThankYou) {
      return (
        <div className="thank-preview">
          {thankMedia ? (
            thankMedia.type?.startsWith("image/") ? (
              <img
                src={thankMedia.url}
                alt="Thank you"
                style={{
                  width: style.imageWidth,
                  height: style.imageHeight,
                  objectFit: "contain",
                  marginBottom: style.imageMB,
                }}
              />
            ) : (
              <div className="media-placeholder">
                {thankMedia.name}
              </div>
            )
          ) : (
            <div
              className="media-placeholder"
              style={{
                width: style.imageWidth,
                height: style.imageHeight,
              }}
            >
              MEDIA
            </div>
          )}

          <h2
            style={{
              color: style.thankTitleColor,
              fontFamily: style.thankTitleFont,
              fontSize: style.thankTitleSize,
              fontStyle:
                style.thankTitleStyle === "italic" ? "italic" : "normal",
              textAlign: style.thankTitleAlign,
            }}
          >
            {style.thankTitleText || "Thank you!"}
          </h2>

          <p
            style={{
              color: style.thankSubtitleColor,
              fontFamily: style.thankSubtitleFont,
              fontSize: style.thankSubtitleSize,
            }}
          >
            {style.thankSubtitleText ||
              "Your response has been submitted successfully."}
          </p>

          <button
            className="preview-button"
            style={{
              background: style.thankBackground,
              color: style.thankText,
              height: style.thankHeight,
              width: style.thankFullWidth ? "100%" : style.thankWidth,
              borderRadius: style.thankRadius,
              border: `${style.thankBorderWidth}px solid ${style.thankBorder}`,
            }}
            onClick={() => {
              setPreviewQuestion(0);
              setSelectedOption(null);
            }}
          >
            {style.thankButtonText || "Done"}
          </button>
        </div>
      );
    }

    const q = previewQuestionData || questions[0];

    return (
      <div className="survey-preview">
        {style.crossEnabled && (
          <button
            className="preview-cross"
            onClick={() => setPreviewQuestion(0)}
            style={{
              color: style.crossColor,
              background: style.crossFill,
              border:
                style.crossStyle === "minimal"
                  ? "none"
                  : `1px solid ${style.crossStroke}`,
              width: style.crossSize,
              height: style.crossSize,
              borderRadius:
                style.crossStyle === "circle"
                  ? "50%"
                  : style.crossStyle === "square"
                  ? "6px"
                  : "0",
            }}
          >
            ×
          </button>
        )}

        <div className="preview-progress">
          {questions.map((_, i) => (
            <span
              key={i}
              className={i <= previewQuestion ? "filled" : ""}
            />
          ))}
        </div>

        <small>
          QUESTION {previewQuestion + 1} OF {pages}
        </small>

        <h2 style={titleStyle}>{q.title}</h2>

        <p style={subtitleStyle}>{q.subtitle}</p>

        <div className="preview-options">
          {q.options.map((option, index) => {
            const selected = selectedOption === index;

            const optionStyle = selected
              ? {
                  color: style.selectedText,
                  background: style.selectedBackground,
                  border: `${style.selectedBorderWidth}px solid ${style.selectedBorder}`,
                }
              : {
                  color: style.unselectedText,
                  background: style.unselectedBackground,
                  border: `${style.unselectedBorderWidth}px solid ${style.unselectedBorder}`,
                };

            return (
              <button
                key={index}
                className="preview-option"
                onClick={() => setSelectedOption(index)}
                style={{
                  ...optionStyle,
                  height: style.optionHeight,
                  marginBottom: style.optionSpacing,
                  borderRadius: style.optionRadius,
                }}
              >
                {style.optionLayout === "radio" && (
                  <span className="choice-dot">
                    {selected ? "●" : "○"}
                  </span>
                )}

                {style.optionLayout === "checkbox" && (
                  <span className="choice-box">
                    {selected ? "✓" : ""}
                  </span>
                )}

                {style.optionLayout === "filled" && (
                  <span className="filled-dot" />
                )}

                <span>{option}</span>
              </button>
            );
          })}
        </div>

        {q.comments && (
          <textarea
            className="preview-comment"
            placeholder="Additional comments..."
            style={{
              color: style.commentText,
              background: style.commentBackground,
              border: `${style.commentBorderWidth}px solid ${style.commentBorder}`,
              fontFamily: style.commentFont,
              fontSize: style.commentSize,
              fontWeight: style.commentWeight,
              textAlign: style.commentAlign,
            }}
          />
        )}

        <button
          className="preview-button"
          onClick={goNext}
          disabled={selectedOption === null}
          style={{
            opacity: selectedOption === null ? 0.5 : 1,
            background: style.ctaBackground,
            color: style.ctaText,
            height: style.ctaHeight,
            width: style.ctaFullWidth ? "100%" : style.ctaWidth,
            border: `${style.ctaBorderWidth}px solid ${style.ctaBorder}`,
            borderRadius: `${style.ctaRadiusTL}px ${style.ctaRadiusTR}px ${style.ctaRadiusBR}px ${style.ctaRadiusBL}px`,
            alignSelf:
              style.ctaAlign === "left"
                ? "flex-start"
                : style.ctaAlign === "right"
                ? "flex-end"
                : "center",
          }}
        >
          {q.buttonText}
        </button>

        {previewQuestion > 0 && (
          <button className="back-button" onClick={goPrevious}>
            ← Back
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="logo">S</div>
          <div>
            <h1>Survey Campaign Builder</h1>
            <p>Campaign configuration workspace</p>
          </div>
        </div>

        <div className="candidate">
          <span>
            <b>Name</b> — Snehil Shukla
          </span>
          <span>
            <b>Roll No.</b> — 2301721530023
          </span>
        </div>
      </header>

      <div className="workspace">
        <aside className="sidebar">
          <div className="side-title">CAMPAIGN</div>

          <button
            className={`nav ${activeTab === "Content" ? "active" : ""}`}
            onClick={() => setActiveTab("Content")}
          >
            Content
          </button>

          <button
            className={`nav ${activeTab === "Styling" ? "active" : ""}`}
            onClick={() => setActiveTab("Styling")}
          >
            Styling
          </button>

          <div className="live">
            <span>●</span>
            Live preview enabled
          </div>
        </aside>

        <main className="editor">
          <div className="editor-header">
            <h2>{activeTab}</h2>
            <p>
              {activeTab === "Content"
                ? "Configure your survey questions and respondent experience."
                : "Customize the appearance of every survey component."}
            </p>
          </div>

          <div className="content">
            {activeTab === "Content"
              ? renderContent()
              : renderStyling()}
          </div>
        </main>

        <aside className="preview-area">
          <div className="preview-header">
            <div>
              <h2>Live Preview</h2>
              <p>Updates instantly</p>
            </div>
            <span>Mobile</span>
          </div>

          <div
            className="phone"
            style={{
              background: "#17181a",
            }}
          >
            <div
              className="phone-screen"
              style={phoneStyle}
            >
              {renderPreview()}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Section({ title, description, badge, children }) {
  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <span>{badge}</span>
      </div>
      {children}
    </section>
  );
}

function StyleSection({ title, children }) {
  return (
    <section className="card style-section">
      <div className="card-header">
        <div>
          <h3>{title}</h3>
        </div>
      </div>
      {children}
    </section>
  );
}

function Field({ label, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
    </div>
  );
}

function Hint({ children }) {
  return <small className="hint">{children}</small>;
}

function Two({ children }) {
  return <div className="two">{children}</div>;
}

function Toggle({ checked, onChange }) {
  return (
    <button
      className={`toggle ${checked ? "on" : ""}`}
      onClick={() => onChange(!checked)}
      type="button"
    >
      <span />
    </button>
  );
}

function ColorField({ label, value, onChange }) {
  return (
    <Field label={label}>
      <div className="color-field">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span>{value}</span>
      </div>
    </Field>
  );
}

function RangeField({ label, value, min, max, step = 1, onChange }) {
  return (
    <Field label={`${label} (${value})`}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </Field>
  );
}

function SelectField({ label, value, options, onChange }) {
  return (
    <Field label={label}>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Field>
  );
}

function StyleButtons({ label, value, options, onChange }) {
  return (
    <Field label={label}>
      <div className="style-buttons">
        {options.map((option) => (
          <button
            key={option}
            className={value === option ? "selected" : ""}
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </Field>
  );
}

export default App;
