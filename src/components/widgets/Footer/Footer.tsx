import ArrowBase from '@/assets/icons/arrow-base.svg?react'
import { Button } from '../../shared'
import styles from './Footer.module.less'

export const Footer = () => {
    return (
        <footer className={`d-flex align-items-center justify-content-center ${styles.footer}`}>
            <div className={`d-flex flex-column align-items-center justify-content-center ${styles.footer__content}`}>
                <h3 className={`font-heading fs-40 text-white text-center ${styles.footer__heading}`}>СВЯЗАТЬСЯ</h3>
                
                <div className={`d-flex ${styles.footer__buttons}`}>
                    <Button className={styles.footer__bot}>Бот</Button>
                    <Button variant="outline" className={styles.footer__reserve}>Резерв бот</Button>
                    <Button variant="outline" className={styles.footer__support}>Поддержка</Button>

                    <Button className={styles.footer__telegram}>Telegram</Button>
                    <Button variant="outline" className={styles.footer__element}>Element</Button>
                    
                    <div className={styles.footer__separator} />

                    <Button className={styles.footer__buttonWithIcon}>
                        Перейти в магазин
                        <ArrowBase className={styles.footer__arrow} color='#000000' />
                    </Button>
                </div>
            </div>
        </footer>
    )
}