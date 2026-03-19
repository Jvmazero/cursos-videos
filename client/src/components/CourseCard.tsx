import { Link } from 'wouter';
import { Star, Users, Play } from 'lucide-react';
import type { Course } from '@/lib/courses-data';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/course/${course.id}`} className="group block h-full">
      <div className="card-premium h-full flex flex-col overflow-hidden">
        {/* Image Container */}
        <div className="relative h-48 overflow-hidden rounded-md mb-4">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
            <div className="w-12 h-12 bg-[#D4A574] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:scale-110">
              <Play className="w-6 h-6 text-[#0F0F0F] fill-[#0F0F0F]" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-[#F5F5F5] mb-2 group-hover:text-[#D4A574] transition-colors line-clamp-2">
            {course.title}
          </h3>

          <p className="text-sm text-[#A0A0A0] mb-3 line-clamp-2">
            {course.description}
          </p>

          <p className="text-xs text-[#808080] mb-4">
            Instrutor: <span className="text-[#D4A574] font-semibold">{course.instructor}</span>
          </p>

          {/* Stats */}
          <div className="flex items-center gap-4 mb-4 text-xs text-[#A0A0A0]">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-[#D4A574] text-[#D4A574]" />
              <span>{course.rating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4 text-[#D4A574]" />
              <span>{course.students.toLocaleString()}</span>
            </div>
          </div>

          {/* Divider */}
          <div className="gold-divider mb-4"></div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold gradient-text">
              R$ {course.price.toFixed(2)}
            </span>
            <span className="text-xs bg-[#D4A574]/10 text-[#D4A574] px-3 py-1 rounded-full font-semibold">
              {course.lessons.length} aulas
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
