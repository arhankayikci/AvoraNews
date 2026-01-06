'use client';

import { IntelligenceStory } from '@/data/intelligence';
import IntelligenceCard from './IntelligenceCard';
import styles from './IntelligenceStream.module.css';

interface IntelligenceStreamProps {
    stories: IntelligenceStory[];
    title?: string;
}

export default function IntelligenceStream({ stories, title }: IntelligenceStreamProps) {
    return (
        <section className={styles.stream}>
            {title && (
                <div className={styles.header}>
                    <h2 className={styles.title}>{title}</h2>
                    <div className={styles.line} />
                </div>
            )}
            <div className={styles.list}>
                {stories.map((story) => (
                    <IntelligenceCard key={story.id} story={story} />
                ))}
            </div>
        </section>
    );
}
