import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  {
    heading: 'Calms Digestive Upset',
    body: 'Stimulating reflex points connected to the stomach and intestines can help reduce cramping, bloating, and the uneasy feeling that often accompanies nausea.'
  },
  {
    heading: 'Balances Nervous System Response',
    body: 'Reflexology helps regulate the vagus nerve, which plays a role in controlling nausea triggered by anxiety or overstimulation.'
  },
  {
    heading: 'Eases Motion Sickness Symptoms',
    body: 'By focusing on inner ear and vestibular reflex points, reflexology can address dizziness and queasiness associated with travel discomfort.'
  },
  {
    heading: 'Supports Pregnancy Wellness',
    body: 'For those experiencing morning sickness, reflexology gently works to harmonize hormonal shifts and ease nausea without the need for medication.'
  },
  {
    heading: 'Reduces Chemo-Related Nausea',
    body: 'Reflex points associated with the liver and pancreas help the body process toxins, making reflexology a complementary relief method for those undergoing chemotherapy.'
  },
  {
    heading: 'Promotes Relaxation & Recovery',
    body: 'Chronic nausea can take a toll on mental health. Reflexology encourages deep relaxation, reducing the stress and fatigue that often accompany persistent queasiness.'
  },
];

export default function NauseaPage() {
  return (
    <BenefitsLayout
  title="Reflexology for Nausea"
  intro="Feeling nauseous can make everything harder—eating, focusing, or even just getting through the day. Reflexology offers a gentle and soothing way to bring relief by working with your body’s natural balance. By applying pressure to reflex points linked to digestion, the nervous system, and hormones, reflexology helps calm that queasy feeling and restore a sense of ease. Whether it’s morning sickness, motion sickness, or nausea from medical treatments, this hands-on approach supports your body in finding comfort without added stress."
      items={items}
    />
  );
}
