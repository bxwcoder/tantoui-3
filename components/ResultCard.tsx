import React from 'react';
import { Phone, MapPin, Clock } from 'lucide-react';
import { DoctorInfo } from '../types';

const ResultCard: React.FC<{ doctor: DoctorInfo }> = ({ doctor }) => (
  <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-3">
    <div>
      <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">
        {doctor.specialty}
      </span>
      <h3 className="text-lg font-bold mt-1">{doctor.name}</h3>
    </div>
    
    <div className="space-y-2 text-sm text-slate-600">
      <div className="flex items-center gap-2">
        <Clock size={16} /> <span>{doctor.hours}</span>
      </div>
      <div className="flex items-start gap-2">
        <MapPin size={16} className="mt-0.5 shrink-0" />
        <span className="underline">{doctor.address}</span>
      </div>
    </div>

    <a 
      href={`tel:${doctor.phone}`}
      className="flex items-center justify-center gap-2 w-full h-11 bg-slate-900 text-white rounded-xl font-bold active:scale-[0.98] transition-all"
    >
      <Phone size={18} />
      電話をかける
    </a>
  </div>
);

export default ResultCard;