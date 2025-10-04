import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  {
    heading: 'Carpal Tunnel Syndrome',
    body: 'Hand reflexology, targeting the wrist and hand reflex points, may help relieve symptoms associated with carpal tunnel syndrome such as pain, numbness, and tingling.'
  },
  {
    heading: 'Tension Headaches',
    body: 'Hand reflexology may assist in alleviating tension headaches by working on reflex points in the head and neck areas of the hand.'
  },
  {
    heading: 'Pain Management',
    body: 'Hand reflexology can assist in managing pain by focusing on specific reflex points associated with the area of discomfort, such as back pain (zone-related reflex points) or joint pain.'
  },
  {
    heading: 'Arthritis',
    body: 'Reflexology on the hand can provide relief for individuals with arthritis by focusing on reflex points associated with joint health, potentially reducing pain and inflammation.'
  },
  {
    heading: 'Weight Management',
    body: "Reflexology on the hand's abdomen zone may aid in appetite control and support weight management goals when used alongside lifestyle measures."
  },
  {
    heading: 'Sinusitis',
    body: 'Hand reflexology can help ease sinusitis symptoms by targeting reflex points related to the sinus passages, potentially reducing congestion and discomfort.'
  },
];

export default function HandsZone() {
  return (
    <BenefitsLayout
      title="Hand Reflexology"
      intro="Our Hand Reflexology service is tailored to provide maximum benefits for your overall health and well-being. By incorporating ear and foot reflexology into sessions, we offer a comprehensive relaxation experience that stimulates blood flow, reduces tension, and improves overall body function. Book your session today and feel the difference."
      items={items}
    />
  );
}
