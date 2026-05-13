import { ModuleCard } from './ModuleCard';

export function CurriculumView({ curriculum, deviceId }) {
  return (
    <section aria-label="Curriculum">
      <div className="space-y-4">
        {curriculum.modules.map(module => (
          <ModuleCard
            key={module.id}
            module={module}
            deviceId={deviceId}
            allModules={curriculum.modules}
          />
        ))}
      </div>
    </section>
  );
}
