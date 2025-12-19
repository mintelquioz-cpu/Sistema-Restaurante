import { Clock, MapPin, Phone, Mail } from 'lucide-react';
import { RestaurantInfo as RestaurantInfoType } from '../types/menu';

interface RestaurantInfoProps {
  info: RestaurantInfoType;
  language: 'es' | 'en';
}

export function RestaurantInfo({ info, language }: RestaurantInfoProps) {
  const title = language === 'es' ? 'Información del Restaurante' : 'Restaurant Information';

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md">
      <h2 className="text-gray-800 mb-6">{title}</h2>
      
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-[#c9b079] mt-1 flex-shrink-0" />
          <div>
            <p className="text-gray-600 text-sm mb-1">
              {language === 'es' ? 'Horario' : 'Schedule'}
            </p>
            <p className="text-gray-800">{info.schedule[language]}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-[#c9b079] mt-1 flex-shrink-0" />
          <div>
            <p className="text-gray-600 text-sm mb-1">
              {language === 'es' ? 'Dirección' : 'Address'}
            </p>
            <p className="text-gray-800">{info.address[language]}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone className="w-5 h-5 text-[#c9b079] mt-1 flex-shrink-0" />
          <div>
            <p className="text-gray-600 text-sm mb-1">
              {language === 'es' ? 'Teléfono' : 'Phone'}
            </p>
            <a
              href={`tel:${info.contact.phone}`}
              className="text-gray-800 hover:text-[#c9b079] transition-colors"
            >
              {info.contact.phone}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Mail className="w-5 h-5 text-[#c9b079] mt-1 flex-shrink-0" />
          <div>
            <p className="text-gray-600 text-sm mb-1">Email</p>
            <a
              href={`mailto:${info.contact.email}`}
              className="text-gray-800 hover:text-[#c9b079] transition-colors"
            >
              {info.contact.email}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}