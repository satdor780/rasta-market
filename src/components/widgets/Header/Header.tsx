import { Button } from '../../shared'
import styles from './Header.module.less'

export const Header = () => {
    return (
        <div className={styles.header}>
            <nav>
                <ul className='d-flex align-items-center gap-6' >
                    <li className={styles.logo}>
                        <a href="#">
                            <img src="/images/logo.png" alt="logo" />
                        </a>
                    </li>
                    <li className='px-3-5'>
                        <a href="#" className='text-white'>Вакансии</a>
                    </li>
                    <li className='px-3-5'>
                        <a href="#" className='text-white'>Купить товар</a>
                    </li>
                </ul>
            </nav>
            <Button small >Войти</Button>
        </div>
    )
}