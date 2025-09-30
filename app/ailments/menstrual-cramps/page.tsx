import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  { heading: 'Cramp Relief', body: 'Reflexology targets reflex points linked to the reproductive system to reduce cramping.' },
  { heading: 'Hormonal Support', body: 'Techniques may help support hormonal balance and cycle comfort.' },
  { heading: 'Reduced Pain', body: 'Gentle pressure can help lower menstrual pain perception.' },
  { heading: 'Relaxation', body: 'Sessions promote relaxation and stress reduction during your cycle.' },
  { heading: 'Improved Circulation', body: 'Better blood flow can ease discomfort.' },
  { heading: 'Complementary Care', body: 'Supports other self-care and medical strategies.' },
];

export default function MenstrualCrampsPage() {
  return (
    <BenefitsLayout
      title="Menstrual Cramps & Reflexology"
      intro="Menstrual cramps can be eased with reflexology by stimulating points connected to the reproductive system and hormonal balance. Our sessions aim to reduce cramping and help you feel more comfortable during your cycle."
      items={items}
    />
  );
}
