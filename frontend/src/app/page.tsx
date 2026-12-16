import Link from "next/link";
import styles from "./page.module.css";


export default function HomePage() {
    return (
        <div className={styles.page}>
            <section className={styles.promo}>
                <h1 className="title-1">
                    JOB APPLICATION TRACKER
                    <br/>
                    <span>Управляй поиском работы системно</span>
                </h1>

                <p>
                    Job Application Tracker — приложение для систематизации
                    и управления откликами на вакансии. Храни информацию
                    о компаниях, отслеживай этапы отбора и контролируй
                    историю взаимодействия с работодателями в одном месте.
                </p>

                <Link href="/applications" className="link">
                    Перейти к откликам
                </Link>
            </section>

            <section>
                <h2 className="title-2">Возможности трекера</h2>

                <article>
                    <h3>Управление откликами</h3>
                    <p>
                        Добавляй вакансии, сохраняй информацию об откликах
                        и отслеживай их текущие статусы.
                    </p>
                </article>

                <article>
                    <h3 className="title-3">Информация о компаниях</h3>
                    <p>
                        Собирай информацию о работодателях, их сайтах
                        и местоположении.
                    </p>
                </article>

                <article>
                    <h3 className="title-3">Контроль этапов отбора</h3>
                    <p>
                        Отслеживай собеседования, предложения о работе
                        и результаты рассмотрения откликов.
                    </p>
                </article>
            </section>

            <section>
                <h2 className="title-2">Начни управлять поиском работы</h2>
                <p>
                    Собери все отклики в одном месте и сделай процесс
                    поиска работы более прозрачным и организованным.
                </p>

                <Link href="/applications" className="link">
                    Открыть трекер
                </Link>
            </section>
        </div>
    );
}
