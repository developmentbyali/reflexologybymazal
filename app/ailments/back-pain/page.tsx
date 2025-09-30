import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  {
    heading: 'Pain Relief',
    body: "While reflexology doesn't address the root causes of back pain, it can be a powerful complementary therapy to manage and reduce discomfort by relaxing tense muscles and soothing inflamed areas."
  },
  {
    heading: 'Improved Circulation',
    body: 'Stimulating reflex points helps enhance blood flow, which delivers vital oxygen and nutrients to the back muscles and tissues, aiding in recovery and reducing stiffness.'
  },
  {
    heading: 'Reduced Muscle Tension',
    body: 'By targeting reflex points associated with the back, reflexology helps release built-up tension, easing tightness and promoting greater flexibility.'
  },
  {
    heading: 'Stress Reduction',
    body: 'Chronic back pain often brings emotional stress. Reflexology promotes deep relaxation, helping to lower stress levels and alleviate the mental strain caused by persistent discomfort.'
  },
  {
    heading: 'Enhanced Posture & Mobility',
    body: 'Reflexology may help relieve pressure and tension that contribute to poor posture, improving spinal alignment and allowing for freer movement.'
  },
  {
    heading: 'Natural Relief Without Medication',
    body: "Reflexology offers a drug-free option for managing back pain, reducing reliance on medications while supporting the body's natural healing capabilities."
  },
];

export default function BackPainPage() {
  return (
    <BenefitsLayout
  title="Reflexology for Back Pain"
  intro="Living with back pain can disrupt your daily life, but reflexology provides a non-invasive way to ease discomfort and promote healing. By stimulating reflex points connected to the spine and surrounding muscles, this therapy works to improve circulation, reduce tension, and support the body’s natural recovery process. Many clients have experienced significant relief, finding it easier to move and reclaim their routine."
      items={items}
    />
  );
}
