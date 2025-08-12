import React, { useEffect, useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import { dummyPublishedCreationData } from '../assets/assets';
import { Heart } from 'lucide-react';

const Community = () => {
  const [creations, setCreations] = useState([]);
  const { user } = useUser();

  const fetchCreations = async () => {
    setCreations(dummyPublishedCreationData);
  };

  useEffect(() => {
    if (user) {
      fetchCreations();
    }
  }, [user]);

  return (
    <div className='flex-1 h-full flex flex-col gap-4 p-6 text-slate-700'>
      <h1 className='text-xl font-semibold mb-2'>Community Creations</h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto'>
        {creations.map((creation, index) => (
          <div
            key={index}
            className='relative group w-full aspect-[4/3] rounded-lg overflow-hidden shadow-sm'
          >
            <img
              src={creation.content}
              alt={`creation-${index}`}
              className='w-full h-full object-cover'
            />

            <div className='absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 text-white'>
              <p className='text-sm mb-2'>{creation.prompt}</p>
              <div className='flex items-center gap-1'>
                <Heart
                  className={`min-w-5 h-5 hover:scale-110 cursor-pointer ${
                    creation.likes.includes(user?.id)
                      ? 'fill-red-600'
                      : 'text-white'
                  }`}
                />
                <span>{creation.likes.length}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;
