'use client';

import { useEffect, useState } from 'react';
import { Order } from '@/lib/store';
import { useI18n, translations } from '@/lib/i18n';

interface DeliveryTrackerProps {
  order: Order;
}

export default function DeliveryTracker({ order }: DeliveryTrackerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [message, setMessage] = useState('');
  const language = useI18n((state) => state.language);
  const t = translations[language];

  const deliverySteps = [
    { key: 'pending', label: t.orderPlaced, description: t.orderReceived },
    { key: 'processing', label: t.processingStatus, description: t.preparingItems },
    { key: 'shipped', label: t.shippedStatus, description: t.packageDispatched },
    { key: 'out_for_delivery', label: t.outForDelivery, description: t.onItsWay },
    { key: 'never_arrives', label: t.onTheRoad, description: t.driverSearching },
  ];

  const messages = [
    t.packageInTransit,
    t.almostThere,
    t.heavyTraffic,
    t.scenicRoute,
    t.donuts,
    t.exploringCity,
    t.driverCoffee,
    t.freshAir,
  ];

  useEffect(() => {
    const stepIndex = deliverySteps.findIndex((s) => s.key === order.status);
    setCurrentStep(Math.max(0, stepIndex));

    const interval = setInterval(() => {
      setMessage(messages[Math.floor(Math.random() * messages.length)]);
    }, 3000);

    return () => clearInterval(interval);
  }, [order.status, messages]);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold mb-6">{t.deliveryTracker}</h2>

      <div className="mb-8">
        <p className="text-center text-gray-600 mb-4">
          {t.order}: <span className="font-mono font-bold">{order.id}</span>
        </p>
        <div className="relative">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2" />
          <div
            className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 transition-all duration-1000"
            style={{ width: `${(currentStep / (deliverySteps.length - 1)) * 100}%` }}
          />
          <div className="relative flex justify-between">
            {deliverySteps.map((step, index) => (
              <div key={step.key} className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                    index <= currentStep
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {index < currentStep ? '✓' : index + 1}
                </div>
                <span className="text-xs mt-2 text-center max-w-[80px]">{step.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center space-y-4">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800 text-sm">
            {deliverySteps[currentStep]?.description}
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-gray-600 italic">"{message}"</p>
        </div>

        <div className="flex justify-center mt-6">
          <div className="animate-bounce">
            <svg className="w-12 h-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </div>
        </div>
        <p className="text-sm text-gray-500">{t.clothesOnWay}</p>
      </div>
    </div>
  );
}
