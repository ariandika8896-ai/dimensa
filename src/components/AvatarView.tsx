import React, { useEffect, useState } from 'react';
import { getAvatarById } from '../data/avatars';

interface AvatarViewProps {
  avatarId: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  theme?: 'dark' | 'mint';
  className?: string;
}

export const AvatarView: React.FC<AvatarViewProps> = ({
  avatarId,
  size = 'md',
  theme = 'mint',
  className = '',
}) => {
  const avatar = getAvatarById(avatarId);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [avatarId, avatar.imageSrc]);

  const dims =
    size === 'sm'
      ? 'w-9 h-9 text-xs'
      : size === 'lg'
        ? 'w-16 h-16 text-lg'
        : size === 'xl'
          ? 'w-24 h-24 text-2xl'
          : 'w-11 h-11 text-sm';

  const showImage = Boolean(avatar.imageSrc) && !imgFailed;
  const isMint = theme === 'mint';

  return (
    <div
      className={`relative rounded-xl overflow-hidden flex items-center justify-center shrink-0 ${dims} ${
        isMint
          ? 'border-2 border-[#54BCEB]/60 bg-[#E6F7FF] shadow-sm shadow-[#54BCEB]/20'
          : 'border border-slate-700/80 bg-slate-900'
      } ${className}`}
      style={
        !showImage
          ? {
              background: isMint
                ? `linear-gradient(135deg, #E6F7FF 0%, #D9F8EE 100%)`
                : `linear-gradient(135deg, #0F172A 0%, ${avatar.accentColor}33 100%)`,
            }
          : undefined
      }
    >
      {showImage ? (
        <img
          key={avatar.imageSrc}
          src={avatar.imageSrc}
          alt={`Avatar ${avatar.name}`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span
          className="font-display font-bold tracking-wider"
          style={{ color: isMint ? '#29445A' : avatar.accentColor }}
        >
          {avatar.monogram}
        </span>
      )}
    </div>
  );
};
