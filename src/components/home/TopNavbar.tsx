import { motion } from 'framer-motion';
import { Bell } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { haptics } from '@/utils/haptics';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuthStore } from '@/stores/authStore';

export function TopNavbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/home';
  const { user } = useAuthStore();

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="sticky top-0 z-50 px-4 pt-safe-top"
    >
      <div className="bg-card/95 backdrop-blur-md rounded-2xl shadow-card mt-3 px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left: User Avatar */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              haptics.light();
              navigate('/profile');
            }}
          >
            <Avatar className="w-10 h-10 border-2 border-accent/20">
              <AvatarImage src={user?.avatar} alt={user?.name} />
              <AvatarFallback className="bg-accent text-accent-foreground font-semibold">
                {user?.name?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
          </motion.button>

          {/* Center: Animated Brand Name */}
          <motion.div 
            className="flex items-center gap-1"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              delay: 0.2, 
              type: 'spring', 
              stiffness: 200, 
              damping: 15 
            }}
          >
            <motion.span 
              className="font-display text-xl font-bold text-foreground tracking-tight"
            >
              Kopi
            </motion.span>
            <motion.span 
              className="w-2 h-2 rounded-full bg-accent"
            />
            <motion.span 
              className="font-display text-xl font-bold text-foreground tracking-tight"
            >
              Klasik
            </motion.span>
          </motion.div>

          {/* Right: Notification */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => {
              haptics.light();
              navigate('/notifications');
            }}
            className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center relative"
          >
            <Bell className="h-5 w-5 text-foreground" />
            {/* Notification dot */}
            <motion.span 
              className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
