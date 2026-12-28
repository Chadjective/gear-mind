import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Music, BookOpen, ArrowRight } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { ProgressRing } from '../components/common/ProgressRing';
import { useDeviceStore } from '../stores/deviceStore';
import { useCurriculumStore } from '../stores/curriculumStore';
import { useProgressStore } from '../stores/progressStore';

export function HomePage() {
  const { devices, fetchDevices } = useDeviceStore();
  const { curricula, fetchCurriculumForDevice } = useCurriculumStore();
  const { progressByDevice, fetchProgressForDevice, getDeviceProgress } = useProgressStore();

  useEffect(() => {
    fetchDevices();
  }, [fetchDevices]);

  useEffect(() => {
    devices.forEach(d => {
      if (d.curriculumId) {
        fetchCurriculumForDevice(d.id);
        fetchProgressForDevice(d.id);
      }
    });
  }, [devices, fetchCurriculumForDevice, fetchProgressForDevice]);

  const recentDevices = devices.slice(0, 3);

  return (
    <div className="animate-fade-in">
      <div className="py-8">
        <div className="lcd px-5 py-6 md:px-8">
          <h1 className="text-5xl md:text-6xl leading-none" style={{ fontFamily: 'var(--font-lcd)' }}>
            Master Your Gear
          </h1>
          <p className="mt-3 pt-3 border-t-2 border-lcd-ink/60 text-xl md:text-2xl leading-tight">
            Your gear has depth you haven't discovered yet. Turn manuals into
            structured learning paths that meet you where you are.
          </p>
        </div>
        {devices.length === 0 && (
          <div className="mt-8">
            <Link to="/inventory">
              <Button size="lg">
                <Music className="w-5 h-5 mr-2" />
                Add Your First Device
              </Button>
            </Link>
          </div>
        )}
      </div>

      {recentDevices.length > 0 && (
        <section aria-labelledby="recent-heading">
          <div className="flex items-center justify-between mb-4">
            <h2 id="recent-heading" className="section-label mr-4">
              Continue Learning
            </h2>
            <Link
              to="/inventory"
              className="text-sm font-medium text-brand-primary hover:text-brand-primary/80 flex items-center gap-1"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentDevices.map(device => {
              const curriculum = curricula[device.id];
              const progress = getDeviceProgress(device.id, curriculum);
              return (
                <Link key={device.id} to={`/device/${device.id}`}>
                  <Card className="p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4">
                      <ProgressRing value={progress.percent} size={48} />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 dark:text-gray-100 truncate">
                          {device.name}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {progress.total > 0
                            ? `${progress.completed} of ${progress.total} lessons`
                            : 'No curriculum yet'}
                        </p>
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {devices.length > 0 && (
        <section className="mt-12 text-center">
          <Card className="p-8 bg-brand-primary/5 dark:bg-brand-primary/10 border-brand-primary/20">
            <BookOpen className="w-10 h-10 text-brand-primary mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
              Practice makes perfect
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              You must fail in order to succeed. Keep learning, one lesson at a time.
            </p>
          </Card>
        </section>
      )}
    </div>
  );
}
