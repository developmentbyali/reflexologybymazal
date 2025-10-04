import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  {
    heading: "Plantar Fasciitis",
    body: "Foot reflexology, concentrating on the heel and foot arch reflex points, can be beneficial for individuals with plantar fasciitis, potentially reducing heel pain and discomfort.",
  },
  {
    heading: "Digestive Disorders",
    body: "Reflexology on the foot can aid in managing various digestive issues such as indigestion, bloating, and constipation by targeting reflex points associated with the digestive system.",
  },
  {
    heading: "Insomnia",
    body: "Foot reflexology can improve sleep quality by stimulating reflex points associated with relaxation and the nervous system, potentially assisting with insomnia and sleep disorders.",
  },
  {
    heading: "Lower Back Pain Management",
    body: "Foot reflexology may help alleviate lower back pain by focusing on reflex points associated with the lower back and lumbar region.",
  },
  {
    heading: "Menstrual Discomfort",
    body: "Reflexology on the foot may provide relief from menstrual discomfort by addressing reflex points related to the reproductive system.",
  },
  {
    heading: "Allergies",
    body: "Reflexology on the foot may help alleviate allergy symptoms by targeting reflex points related to the respiratory system and sinuses.",
  },
];

export default function FeetZone() {
  return (
    <BenefitsLayout
      title="Foot Reflexology"
      intro="Foot Reflexology is a natural therapy that uses specific pressure points on the feet to help promote healing in the body. When combined with Ear and Hand Reflexology, this holistic approach can help with relaxation, reducing stress and anxiety, and even improving circulation. Come to our reflexology practice for a session and discover how Foot Reflexology can help you on your journey toward better health."
      items={items}
    />
  );
}
