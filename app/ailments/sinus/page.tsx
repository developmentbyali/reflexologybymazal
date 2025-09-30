import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  {
    heading: 'Sinus Pressure Relief',
    body: "While reflexology doesn't directly address the root cause of sinus issues, it can effectively help manage sinus pressure and discomfort by promoting relaxation and circulation in related areas."
  },
  {
    heading: 'Improved Drainage',
    body: 'Stimulating specific reflex points can encourage better sinus drainage, reducing blockages and easing symptoms like congestion and headaches.'
  },
  {
    heading: 'Reduced Inflammation',
    body: 'Reflexology promotes circulation, which may help decrease inflammation in the sinus passages and provide relief from irritation and swelling.'
  },
  {
    heading: 'Stress Reduction',
    body: 'Sinus discomfort can often feel overwhelming and stressful. Reflexology can help reduce overall stress, which may alleviate tension-related sinus symptoms and enhance relaxation.'
  },
  {
    heading: 'Enhanced Respiratory Function',
    body: 'By targeting reflex points linked to the nasal and respiratory systems, reflexology may improve airflow and support easier breathing, especially during sinus flare-ups.'
  },
  {
    heading: 'Better Sleep Quality',
    body: 'Chronic sinus discomfort can disrupt sleep patterns. Reflexology can promote relaxation and help relieve sinus-related symptoms, contributing to more restful and uninterrupted sleep.'
  },
];

export default function SinusPage() {
  return (
    <BenefitsLayout
      title="Reflexology for Sinus"
      intro="Our Reflexology for Sinus Relief provides a gentle, natural approach to alleviating sinus discomfort. By applying precise pressure to reflex points on the feet, hands, and ears, we work to reduce congestion, ease pain, and support sinus drainage. Many of our clients notice a significant improvement in their sinus symptoms after just a few sessions."
      items={items}
    />
  );
}
