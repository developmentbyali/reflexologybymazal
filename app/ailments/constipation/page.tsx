import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  {
    heading: 'Digestive support',
    body: 'While reflexology does not treat the underlying causes of constipation, it can be an effective complementary therapy for stimulating the digestive system and encouraging regularity.'
  },
  {
    heading: 'Enhanced Circulation',
    body: 'Reflexology helps improve blood flow, which may support the delivery of oxygen and nutrients to the digestive organs. This can enhance overall digestive function and aid in relieving constipation.'
  },
  {
    heading: 'Stress Reduction',
    body: 'Digestive issues like constipation are often linked to stress. Reflexology induces deep relaxation, which can reduce stress and tension, creating a more favorable environment for healthy digestion.'
  },
  {
    heading: 'Improved Gut Function',
    body: 'By activating reflex points connected to the stomach, intestines, and colon, reflexology may promote better gut motility and help alleviate blockages or sluggishness in the digestive system.'
  },
  {
    heading: 'Natural Relief Without Medication',
    body: 'Reflexology offers a drug-free alternative for easing constipation. By supporting the body’s natural processes, it can reduce the reliance on laxatives or other medications that may have side effects.'
  },
  {
    heading: 'Increased Comfort & Energy',
    body: 'Reflexology sessions not only target digestive relief but also help clients feel more energized and less bloated. This renewed comfort can improve daily life and overall well-being.'
  },
];

export default function ConstipationPage() {
  return (
    <BenefitsLayout
      title="Reflexology for Constipation"
      intro="Our Reflexology for Constipation Relief offers a natural and non-invasive way to support digestive health. By targeting specific reflex points on the feet, hands, and ears, we aim to stimulate the digestive system and promote healthy bowel movements. Many of our clients have experienced noticeable improvements in their symptoms after a few sessions, feeling lighter and more comfortable."
      items={items}
    />
  );
}
