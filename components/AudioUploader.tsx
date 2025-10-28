
import React, { useRef, useState } from 'react';
import type { Section, AudioFile } from '../types';

const UploadIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M11.47 1.72a.75.75 0 011.06 0l3 3a.75.75 0 01-1.06 1.06l-1.72-1.72V10.5a.75.75 0 01-1.5 0V4.06L9.53 5.78a.75.75 0 01-1.06-1.06l3-3zM11.25 12.75a.75.75 0 00-1.5 0v2.25H9a.75.75 0 000 1.5h2.25V18.75a.75.75 0 001.5 0v-2.25H15a.75.75 0 000-1.5h-2.25V12.75z" /><path fillRule="evenodd" d="M3.75 14.25a.75.75 0 01.75-.75h15a.75.75 0 01.75.75v5.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25v-5.25z" clipRule="evenodd" /></svg>
);

const GripVerticalIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M10.5 3a.75.75 0 00-1.5 0v18a.75.75 0 001.5 0V3zM15 3a.75.75 0 00-1.5 0v18a.75.75 0 001.5 0V3z" /></svg>
);

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}><path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 013.878.512.75.75 0 11-.256 1.478l-.209-.035-1.005 13.006a.75.75 0 01-.75.75H5.625a.75.75 0 01-.75-.75L3.87 6.66l-.209.035a.75.75 0 01-.256-1.478A48.567 48.567 0 017.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 013.369 0c1.603.051 2.815 1.387 2.815 2.951zm-6.136-1.452a51.196 51.196 0 013.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 00-6 0v-.113c0-.794.609-1.428 1.364-1.452z" clipRule="evenodd" /></svg>
);


interface AudioUploaderProps {
  section: Section;
  onAudioAdd: (files: FileList) => void;
  onAudioRemove: (fileId: string) => void;
  onAudioReorder: (reorderedFiles: AudioFile[]) => void;
  audioRef: React.RefObject<HTMLAudioElement>;
}

export const AudioUploader: React.FC<AudioUploaderProps> = ({
  section,
  onAudioAdd,
  onAudioRemove,
  onAudioReorder,
  audioRef,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onAudioAdd(files);
      e.target.value = '';
    }
  };

  const handleTestAudio = () => {
    if (audioRef.current && section.audioFiles.length > 0) {
      const firstAudioUrl = section.audioFiles[0].url;
      if (audioRef.current.paused || audioRef.current.src !== firstAudioUrl) {
        audioRef.current.src = firstAudioUrl;
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  };
  
  const handleDragStart = (e: React.DragEvent<HTMLLIElement>, id: string) => {
    setDraggedItemId(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent<HTMLLIElement>) => {
    e.preventDefault();
  };
  
  const handleDrop = (e: React.DragEvent<HTMLLIElement>, targetId: string) => {
    e.preventDefault();
    if (!draggedItemId || draggedItemId === targetId) return;

    const files = [...section.audioFiles];
    const draggedItemIndex = files.findIndex(f => f.id === draggedItemId);
    const targetItemIndex = files.findIndex(f => f.id === targetId);
    
    const [draggedItem] = files.splice(draggedItemIndex, 1);
    files.splice(targetItemIndex, 0, draggedItem);
    
    onAudioReorder(files);
    setDraggedItemId(null);
  };

  const handleDragEnd = () => {
    setDraggedItemId(null);
  };
  
  return (
    <div className="bg-white dark:bg-navy-dark shadow-lg rounded-xl p-6 h-full flex flex-col">
      <h2 className="text-xl font-bold mb-4 text-navy-deep dark:text-white">Listening Playlist</h2>
      
      <div 
        className="flex flex-col items-center justify-center border-2 border-dashed border-navy-medium dark:border-gray-600 rounded-lg p-6 cursor-pointer hover:bg-navy-light/50 dark:hover:bg-navy-deep/50 transition-colors mb-4"
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          type="file"
          accept="audio/mp3,audio/wav"
          multiple
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          aria-label="Upload audio files"
        />
        <UploadIcon className="h-10 w-10 text-gray-400 mb-2" />
        <p className="text-center text-gray-500 dark:text-gray-400">
          Click to add audio files
        </p>
        <p className="text-xs text-center text-gray-400 dark:text-gray-500">MP3 or WAV</p>
      </div>

      {section.audioFiles.length > 0 && (
        <div className="flex-grow overflow-y-auto pr-2 -mr-2">
            <ul className="space-y-2">
                {section.audioFiles.map((audio, index) => (
                    <li
                        key={audio.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, audio.id)}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, audio.id)}
                        onDragEnd={handleDragEnd}
                        className={`flex items-center p-2 bg-navy-light dark:bg-navy-deep/50 rounded-md transition-opacity ${draggedItemId === audio.id ? 'opacity-50' : 'opacity-100'}`}
                    >
                        <GripVerticalIcon className="h-5 w-5 mr-2 text-gray-400 cursor-move" />
                        <span className="flex-grow text-sm truncate" title={audio.file.name}>
                            {index + 1}. {audio.file.name}
                        </span>
                        <button onClick={() => onAudioRemove(audio.id)} className="p-1 text-gray-400 hover:text-red-500" aria-label={`Remove ${audio.file.name}`}>
                            <TrashIcon className="h-5 w-5" />
                        </button>
                    </li>
                ))}
            </ul>
        </div>
      )}

      {section.audioFiles.length > 0 && (
          <button
            onClick={handleTestAudio}
            className="w-full mt-4 py-2 px-4 bg-accent-dark dark:bg-accent-dark text-white rounded-md hover:opacity-90 transition-opacity"
          >
            Test Playlist (plays first track)
          </button>
      )}
    </div>
  );
};
