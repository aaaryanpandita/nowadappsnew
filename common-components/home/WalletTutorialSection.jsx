"use client";
import React, { useState } from 'react';
import { Smartphone, Monitor } from 'lucide-react';
import { BackgroundGradient } from "@/components/ui/background-gradient";

const WalletTutorialSection = () => {
  const [activeTab, setActiveTab] = useState('mobile');

  return (
    <div id="wallet-tutorial-section" className="mt-8 md:mt-12 mx-2">
      <div className="max-w-5xl mx-auto bg-brand-background p-3 sm:p-5 rounded-xl border border-gray-700">
        {/* Header */}
        <div className="text-center mb-4 md:mb-5">
          <div className="flex items-center justify-center gap-2 mb-3">
            <img
              src="/assets/brand/onlyLogo.png"
              alt="NOWA"
              className="h-5 w-5 md:h-6 md:w-6"
            />
            <h2 className="text-lg md:text-xl font-semibold text-white">How to Connect Trust Wallet</h2>
          </div>
        </div>

        {/* Tabs - Responsive */}
        <div className="flex bg-gray-900/30 rounded-lg p-1 mb-4 md:mb-5 max-w-xs mx-auto">
          <button
            onClick={() => setActiveTab('mobile')}
            className={`flex items-center justify-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded-md font-medium transition-all flex-1 text-xs md:text-sm cursor-pointer ${
              activeTab === 'mobile'
                ? 'bg-[#00FFA9] text-black'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3 h-3 md:w-4 md:h-4" />
            Mobile
          </button>
          <button
            onClick={() => setActiveTab('desktop')}
            className={`flex items-center justify-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded-md font-medium transition-all flex-1 text-xs md:text-sm cursor-pointer ${
              activeTab === 'desktop'
                ? 'bg-[#00FFA9] text-black'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Monitor className="w-3 h-3 md:w-4 md:h-4" />
            Desktop
          </button>
        </div>

        {/* Content */}
        <div className="px-1 md:px-2">
          {activeTab === 'mobile' && (
            <div className="space-y-3 md:space-y-4">
              <div className="text-center">
                <p className="text-gray-400 text-xs md:text-sm mb-3 md:mb-4">
                  Connect your Trust Wallet on mobile device
                </p>
              </div>

              {/* Mobile Videos Section - Responsive Grid */}
              <div className="bg-gray-900/30 rounded-lg p-3 md:p-5">
                {/* Grid switches from 1 column on mobile to 2 columns on md+ screens */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5 mb-4 md:mb-5">
                  <div className="w-full bg-black rounded-lg flex items-center justify-center">
                    <video 
                      controls 
                      className="w-full h-auto rounded-lg" 
                      style={{ 
                        minHeight: '200px', 
                        maxHeight: '300px',
                        aspectRatio: '16/9'
                      }}
                    >
                      <source src="/assets/videos/NOWA_mobile.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                  
                  <div className="w-full bg-black rounded-lg flex items-center justify-center">
                    <video 
                      controls 
                      className="w-full h-auto rounded-lg" 
                      style={{ 
                        minHeight: '200px', 
                        maxHeight: '300px',
                        aspectRatio: '16/9'
                      }}
                    >
                      <source src="/assets/videos/nowamobile.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
                
                {/* Mobile Instructions - You can add instructions here */}
                
              </div>
            </div>
          )}

          {activeTab === 'desktop' && (
            <div className="space-y-3 md:space-y-4">
              <div className="text-center">
                <p className="text-gray-400 text-xs md:text-sm mb-3 md:mb-4">
                  Connect Trust Wallet on desktop using Wallet Extension
                </p>
              </div>

              {/* Desktop Video Section - Responsive Center */}
              <div className="bg-gray-900/30 rounded-lg p-3 md:p-5">
                <div className="flex justify-center items-center">
                  <div className="w-full max-w-3xl">
                    <div className="w-full bg-black rounded-lg flex items-center justify-center mb-4 md:mb-5">
                      <video 
                        controls 
                        className="w-full h-auto rounded-lg" 
                        style={{ 
                          minHeight: '250px', 
                          maxHeight: '450px',
                          aspectRatio: '16/9'
                        }}
                      >
                        <source src="/assets/videos/nowa.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    </div>
                  </div>
                </div>

                {/* Desktop Instructions - You can add instructions here */}
               
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WalletTutorialSection;