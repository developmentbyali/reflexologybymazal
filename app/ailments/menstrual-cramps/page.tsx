import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  {
    heading: 'Cramps Relief, Relaxed Muscles',
    body: 'Reflexology targets key reflex points connected to the uterus and pelvic region to ease painful muscle contractions, helping to reduce the intensity of cramps and bring relief to the lower abdomen.'
  },
  {
    heading: 'Hormonal Balance for Smoother Cycles',
    body: 'By stimulating reflex points related to the endocrine system, reflexology helps regulate hormone production, easing the mood swings, bloating, and discomfort that can come with hormonal fluctuations during your cycle.'
  },
  {
    heading: 'Lower Back Pain Relief',
    body: 'Reflexology works on points connected to the lower back, helping to alleviate the dull or sharp aches that often accompany menstrual cramps, providing a welcome break from the pressure and discomfort.'
  },
  {
    heading: 'Improved Blood Circulation',
    body: 'By encouraging better circulation to the pelvic area, reflexology helps deliver more oxygen and nutrients to tissues and muscles, reducing inflammation and promoting a sense of lightness and comfort during your period.'
  },
  {
    heading: 'Stress Reduction, Emotional Ease',
    body: 'The hormonal changes tied to menstruation can lead to emotional strain. Reflexology provides a calming effect, helping you manage stress, reduce irritability, and find emotional balance during your cycle.'
  },
  {
    heading: 'Natural Pain Relief Without Medication',
    body: 'Reflexology offers a holistic, drug-free option for managing menstrual pain, supporting the body’s natural healing processes and reducing the need for over-the-counter painkillers.'
  },
];

export default function MenstrualCrampsPage() {
  return (
    <BenefitsLayout
      title="Reflexology for Menstrual Cramps"
      intro="Menstrual cramps can be eased with reflexology by stimulating points connected to the reproductive system and hormonal balance. Our sessions aim to reduce cramping and help you feel more comfortable during your cycle."
      items={items}
    />
  );
}
