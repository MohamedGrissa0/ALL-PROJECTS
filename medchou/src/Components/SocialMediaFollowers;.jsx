import React from 'react';
import { FaFacebook, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa6';

const socialMediaData = [
    { platform: 'Facebook', icon: <FaFacebook />, followers: '751K', color: 'text-blue-600' },
    { platform: 'Instagram', icon: <FaInstagram />, followers: '552K', color: 'text-pink-500' },
    { platform: 'TikTok', icon: <FaTiktok />, followers: '726K', color: 'text-black' },
    { platform: 'YouTube', icon: <FaYoutube />, followers: '2K', color: 'text-red-600' },
];  

const SocialMediaFollowers = () => {
    return (
        <div id='social' className='md:mt-8 flex items-center flex-col justify-center gap-6 bg-gradient-to-b p-4 pt-6 md:pt-32'>
      <p className="text-4xl md:text-5xl 2xl:text-7xl text-center mt-16 md:mt-20 luckiest-guy-regular text-black">
      Social Media Stats
            </p>
            <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
                {socialMediaData.map((media, index) => (
                    <div
                        key={index}
                        className="flex flex-col h-max items-center p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 bg-white text-black w-64 md:w-72"
                    >
                        <div className={`text-4xl mb-4 ${media.color}`}>{media.icon}</div>
                        <h3 className="text-xl font-bold luckiest-guy-regular">{media.platform}</h3>
                        <p className="text-lg luckiest-guy-regular">{media.followers} Followers</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SocialMediaFollowers;
