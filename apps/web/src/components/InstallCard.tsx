import { useI18n } from "../i18n/I18nContext";
import { install, needsManualInstall, useInstallPrompt } from "../install";
import { Icon } from "./ui/Icon";

export function InstallCard() {
  const { t } = useI18n();
  const prompt = useInstallPrompt();
  const manual = needsManualInstall();

  if (!prompt && !manual) return null;

  return (
    <section className="panel install">
      <h2>{t("installTitle")}</h2>
      <p className="hint">{t(prompt ? "installLead" : "installIos")}</p>
      {prompt && (
        <button className="btn primary" onClick={install}>
          <Icon name="plus" size={18} />
          {t("installAction")}
        </button>
      )}
    </section>
  );
}
