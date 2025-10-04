import React from 'react';
import PostLayout from '../components/PostLayout';
import ConcentricRings from './ConcentricRings';
import StackedHex from './StackedHex';
import LayeredTriangle from './LayeredTriangle';
import StackedLayers from './StackedLayers';
import StackedCircularLayers from './StackedCircularLayers';
import StackedTriangleLayers from './StackedTriangleLayers';

type BenefitItem = {
  heading: string;
  body: string;
};

interface BenefitsLayoutProps {
  title: string;
  intro?: string;
  items: BenefitItem[]; // expected order: 6 items
}

export default function BenefitsLayout({ title, intro = '', items }: BenefitsLayoutProps) {
  const icons = [
    <ConcentricRings size={50} blur={1.5} className="inline-block" key="i0" />,
    <StackedHex size={50} gap={6} layers={5} className="inline-block" key="i1" />,
    <LayeredTriangle size={65} className="inline-block" key="i2" />,
    <StackedLayers size={55} className="inline-block" key="i3" />,
    <StackedCircularLayers size={50} className="inline-block" key="i4" />,
    <StackedTriangleLayers size={50} className="inline-block" key="i5" />,
  ];

  return (
    <PostLayout title={title}>
  {intro ? <p className="mb-4 text-gray-700 px-4 sm:px-6 md:px-12 lg:px-[125px]">{intro}</p> : null}
  <hr className="my-6 border-gray-600 " />

  <section className="max-w-[950px] mx-auto mt-10 px-4 sm:px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 md:gap-x-36 gap-y-10 md:gap-y-24">
        {items.map((it, idx) => (
          <div key={idx} className={`flex ${idx === 2 ? 'gap-3' : 'gap-6'} items-start`}>
            <span className={idx === 2 ? 'mt-0 self-start' : 'mt-1'}>{icons[idx]}</span>
            <div>
              <h3 className="font-cinzel text-xl text-[#1a4150] mb-2">{it.heading}</h3>
              <p className="text-gray-700">{it.body}</p>
            </div>
          </div>
        ))}
      </section>
    </PostLayout>
  );
}
