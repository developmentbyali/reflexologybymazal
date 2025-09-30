import BenefitsLayout from "../../components/BenefitsLayout";

const items = [
  {
    heading: 'Joint Pain Relief',
    body: 'Reflexology targets reflex points linked to affected joints, helping to calm pain signals and reduce discomfort without added strain on the body.'
  },
  {
    heading: 'Reduced Inflammation',
    body: 'By stimulating points associated with the immune system, reflexology may help temper the inflammatory response, a key factor in rheumatoid arthritis flare-ups.'
  },
  {
    heading: 'Eased Morning Stiffness',
    body: 'Regular sessions can support circulation and relaxation, helping to minimize the stiffness many experience upon waking.'
  },
  {
    heading: 'Enhanced Immune Function',
    body: 'Rheumatoid arthritis is an autoimmune condition, and reflexology’s focus on immune system reflex points may help balance and optimize its function over time.'
  },
  {
    heading: 'Stress And Flare-Up Management',
    body: 'Stress often exacerbates symptoms, but reflexology promotes deep relaxation, helping to lower cortisol levels and potentially reduce the frequency of flare-ups.'
  },
  {
    heading: 'Improved Range of Motion',
    body: 'By addressing tension in the reflex areas associated with muscles and connective tissue, reflexology supports improved mobility and joint flexibility.'
  },
];

export default function RheumatoidArthritisPage() {
  return (
    <BenefitsLayout
  title="Rheumatoid Arthritis"
  intro="Managing rheumatoid arthritis can feel overwhelming, with joint pain, swelling, and stiffness often limiting your daily activities. Reflexology provides a soothing, non-invasive method to complement traditional treatments by stimulating reflex points connected to the joints, immune system, and inflamed areas. This therapy works to alleviate discomfort, reduce inflammation, and promote overall balance, empowering you to take small yet meaningful steps toward relief and mobility."
      items={items}
    />
  );
}



