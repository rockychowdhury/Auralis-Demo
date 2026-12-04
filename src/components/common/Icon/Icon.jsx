import {
  FaBookOpen,
  FaBriefcase,
  FaCertificate,
  FaChalkboardTeacher,
  FaChartLine,
  FaFlask,
  FaGlobe,
  FaGraduationCap,
  FaHardHat,
  FaLaptopCode,
  FaSatelliteDish,
  FaUserTie,
} from 'react-icons/fa';

const icons = {
  FaBookOpen,
  FaBriefcase,
  FaCertificate,
  FaChalkboardTeacher,
  FaChartLine,
  FaFlask,
  FaGlobe,
  FaGraduationCap,
  FaHardHat,
  FaLaptopCode,
  FaSatelliteDish,
  FaUserTie,
};

export default function Icon({ name, ...props }) {
  const Cmp = icons[name];
  return Cmp ? <Cmp aria-hidden="true" {...props} /> : null;
}
