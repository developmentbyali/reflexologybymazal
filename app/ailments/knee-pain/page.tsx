import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  { heading: 'Muscle Relaxation', body: 'Reflexology helps relax the muscles surrounding the knee, which can significantly reduce tension and discomfort.' },
  { heading: 'Enhanced Mobility', body: 'By reducing muscle tension and promoting relaxation, reflexology can contribute to improved knee mobility, making it easier to move and engage in daily activities.' },
  { heading: 'Pain Alleviation', body: 'Reflexology can effectively reduce knee pain by promoting relaxation and reducing muscle tension, potentially providing immediate relief.' },
  { heading: 'Enhanced Blood Circulation', body: 'Reflexology improves blood circulation, potentially reducing inflammation around the knee and aiding in the delivery of essential nutrients to the affected area.' },
  { heading: 'Improved Nerve Function', body: 'Reflexology may indirectly enhance the function of the nervous system by promoting relaxation and potentially reducing pressure on the knee nerves.' },
  { heading: 'Holistic Well-being', body: 'Reflexology takes a holistic approach to overall health, which may address imbalances and contribute to a reduction in the frequency and severity of knee pain episodes.' },
];

export default function KneePainPage() {
  return (
    <BenefitsLayout
      title="Reflexology for Knee Pain"
      intro="Our reflexology for knee pain management is the perfect solution for those who want to eliminate knee pain without resorting to costly and invasive medical procedures. By working on specific pressure points on your feet, our reflexologist can help alleviate knee pain and improve overall health and wellness. Book a session with us today and discover the benefits of reflexology for yourself."
      items={items}
    />
  );
}
