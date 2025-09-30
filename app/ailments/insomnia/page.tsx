import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  {
    heading: 'Relaxation & Stress Relief',
    body: 'Insomnia often stems from stress and an overactive mind. Reflexology can help calm the nervous system, promoting deep relaxation and easing mental tension that interferes with sleep.'
  },
  {
    heading: 'Hormonal Balance',
    body: 'Stimulating reflex points connected to the endocrine system may help regulate hormones, including those that influence sleep, such as melatonin and cortisol.'
  },
  {
    heading: 'Improved Circulation',
    body: 'Better blood flow from reflexology can enhance oxygen delivery to the brain and body, which supports physical relaxation and better sleep patterns.'
  },
  {
    heading: 'Nervous System Support',
    body: 'Reflexology encourages the body’s natural balance by soothing the nervous system, reducing restlessness, and promoting a state of calm that is essential for falling asleep.'
  },
  {
    heading: 'Reduced Reliance on Sleep Aids',
    body: 'Reflexology provides a holistic and drug-free alternative to sleep aids, allowing the body to naturally address sleep issues without dependency on medications.'
  },
  {
    heading: 'Enhanced Energy During the Day',
    body: 'By improving sleep quality, reflexology not only helps with insomnia but also boosts energy levels and mental clarity, helping you feel refreshed and focused throughout the day.'
  },
];

export default function InsomniaPage() {
  return (
    <BenefitsLayout
  title="Reflexology for Insomnia"
  intro="Struggling to fall asleep or stay asleep can feel like an endless cycle, but reflexology offers a soothing, holistic approach to break it. By activating specific reflex points on the feet, hands, and ears, this gentle therapy aims to calm your mind, reset your body’s internal clock, and prepare you for a deeper, more restful sleep. Many clients have shared how reflexology has transformed their nights, helping them wake up feeling truly refreshed."
      items={items}
    />
  );
}
