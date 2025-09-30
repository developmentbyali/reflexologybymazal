import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  {
    heading: 'Pain Reduction',
    body: 'Reflexology may help lessen the intensity of fibromyalgia-related pain by calming overactive nerve responses and promoting relaxation in the affected areas.'
  },
  {
    heading: 'Improved Sleep Quality',
    body: 'By encouraging relaxation and reducing stress, reflexology can support better sleep, helping to counteract the fatigue that often accompanies fibromyalgia.'
  },
  {
    heading: 'Stress and Anxiety Relief',
    body: 'Chronic pain can heighten stress and anxiety, but reflexology fosters a deep sense of calm, aiding in emotional relief and mental clarity.'
  },
  {
    heading: 'Enhanced Energy Levels',
    body: 'Stimulating reflex points tied to energy flow can help combat the persistent fatigue associated with fibromyalgia, leaving you feeling more refreshed.'
  },
  {
    heading: 'Reduced Muscle Stiffness',
    body: 'Reflexology promotes improved blood flow and relaxation in the muscles, which may ease stiffness and enhance flexibility.'
  },
  {
    heading: 'Better Circulation',
    body: 'By activating reflex points, this therapy improves circulation, delivering essential nutrients and oxygen to tissues, aiding in the body’s natural healing processes.'
  },
];

export default function FibromyalgiaPage() {
  return (
    <BenefitsLayout
  title="Reflexology for Fibromyalgia"
  intro="Living with fibromyalgia can be a daily challenge, with widespread pain and fatigue often interfering with your quality of life. Reflexology offers a gentle, holistic approach to alleviating these symptoms by targeting reflex points connected to areas commonly affected by fibromyalgia. This therapy aims to reduce pain, improve energy levels, and encourage relaxation, helping you regain a sense of balance and control over your well-being."
      items={items}
    />
  );
}
