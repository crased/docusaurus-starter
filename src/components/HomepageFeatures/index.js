import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    icon: '\u{1F3AE}',
    title: 'Game Automation',
    description:
      'Run games via Wine or native Linux, capture screenshots, read live memory state, and generate intelligent bot scripts with LLM-powered code generation.',
  },
  {
    icon: '\u{1F441}',
    title: 'Computer Vision',
    description:
      'Built-in annotation tool, YOLO11/YOLO26 training pipeline, and a self-learning play-annotate-train loop for continuous improvement.',
  },
  {
    icon: '\u{1F4CA}',
    title: 'Performance Analysis',
    description:
      'Game diagnostics: engine configs, runtime environment, ProtonDB data, Wine/DXVK prefix scanning, known fixes, and LLM-generated reports.',
  },
  {
    icon: '\u{1F9E0}',
    title: 'Memory Reading',
    description:
      'Four-layer Mono/Unity memory reading system -- from raw process_vm_readv up to config-driven game state with pointer chain traversal.',
  },
  {
    icon: '\u{1F916}',
    title: 'Three-Domain Bots',
    description:
      'Read-Fuse-Dispatch-Act architecture. Combines memory telemetry and YOLO spatial detections to drive navigation and combat strategies.',
  },
  {
    icon: '\u{1F527}',
    title: 'Engine Detection',
    description:
      'Automatically identifies Unreal Engine 3/4, Unity, Void Engine, and id Tech from directory structure, then adapts analysis accordingly.',
  },
];

function Feature({icon, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className={styles.featureCard}>
        <span className={styles.featureIcon}>{icon}</span>
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={clsx('features-section', styles.features)}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
