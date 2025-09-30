import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  { heading: 'Tension Relief', body: 'Reflexology is a soothing and effective technique to alleviate hip tension. By applying pressure to specific points, it encourages the release of built-up tension, offering relief that goes beyond the surface' },
  { heading: 'Muscle Relaxation', body: 'The pressure applied in reflexology helps your hip muscles relax and unwind. This results in reduced muscle tension, paving the way for a more relaxed and comfortable hip region.' },
  { heading: 'Enhanced Mobility', body: 'Say goodbye to stiffness and hello to newfound hip mobility. Reflexology promotes the fluidity of hip movement, making everyday activities more comfortable and enjoyable' },
  { heading: 'Quality Sleep', body: 'Sleepless nights due to hip discomfort? Reflexology can be your ticket to quality sleep. It ushers in a sense of calm that sure to help you drift off into a restful slumber.' },
  { heading: 'Pain Management', body: 'Reflexology stands as a loyal companion in your quest to manage hip tension and discomfort. It complements your medical treatment plan, providing an additional layer of comfort and relief.' },
  { heading: 'Overall Balance', body: 'Reflexology is all about achieving a holistic balance in your body. It aims to align your well-being, reduce the risk of recurring hip pain, and bring equilibrium to your physical and emotional state.' },
];

export default function HipPainPage() {
  return (
    <BenefitsLayout
      title="Reflexology for Hip Pain"
      intro="If you're struggling with hip tension and pain, our reflexology treatment could be the solution you've been searching for. By applying accupressure to specific reflex points on the feet, hands, and ears, we can help to alleviate pain and tension in the hip area. Mazal the Certified Reflexologist will work with you to create a personalized treatment to achieve the best results."
      items={items}
    />
  );
}
