import React, { useContext } from 'react'
import Button from './Button'
import { ThemeContext } from '../App'
import './ThemeToggle.css'

const ThemeToggle = () => {
    const { theme, toggleTheme } = useContext(ThemeContext)
    return (
        <div className='ThemeToggle'>
            <Button
                text={theme === 'dark' ? '☀️ 라이트 모드' : '🌙 다크 모드'}
                onClick={toggleTheme}
            />
            <p>내 반려동물의 오늘 배변과 건강 상태를 기록해주세요.</p>
        </div>
        
    )
}

export default ThemeToggle