import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  {
    heading: 'Tinnitus',
    body: 'Ear reflexology may provide relief for individuals with tinnitus by focusing on reflex points associated with the ear and auditory system, potentially reducing ringing or buzzing sensations.'
  },
  {
    heading: 'Digestive Issues',
    body: 'Stimulating nerves connected to the digestive system can promote better digestive health and ease symptoms of indigestion and constipation.'
  },
  {
    heading: 'Motion Sickness',
    body: 'Ear reflexology may help alleviate symptoms of motion sickness by stimulating reflex points associated with balance and the inner ear.'
  },
  {
    heading: 'Allergies & Sinus Issues',
    body: 'Focusing on nerve points associated with the sinuses, ear reflexology can help alleviate symptoms of allergies and sinus congestion.'
  },
  {
    heading: 'Migraines & Headaches',
    body: 'By stimulating the nerve endings related to the head and neck, ear reflexology may provide relief from migraines and headaches.'
  },
  {
    heading: 'Jaw Pain & TMJ',
    body: 'Ear reflexology may assist individuals with jaw pain and temporomandibular joint (TMJ) disorders by focusing on reflex points associated with the jaw and face.'
  },
];

export default function EarsZone() {
  return (
    <BenefitsLayout
      title="Ear Reflexology"
      intro={"Through the gentle manipulation of the ear's reflex points, ear reflexology can promote balance and healing throughout the body. It's a natural, non-invasive therapy that works in conjunction with hand and foot reflexology to provide a comprehensive healing experience. Our ear reflexology sessions are designed to help clients find relief from a range of physical and emotional issues."}
      items={items}
    />
  );
}
