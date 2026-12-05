import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import LearnerLayout from './learner/Layout'
import CoursePacks from './learner/CoursePacks'
import CourseDetail from './learner/CourseDetail'
import Game from './learner/Game'
import EditorLayout from './editor/Layout'
import EditorPacks from './editor/Packs'
import CourseEditor from './editor/CourseEditor'
import CreateCourse from './editor/CreateCourse'

export default function App() {
  return (
    <Routes>
      {/* 首页即「我的课程包」 */}
      <Route path="/" element={<Navigate to="/app/courses" replace />} />

      {/* 学习端：只保留我的课程包及其详情 */}
      <Route path="/app" element={<LearnerLayout />}>
        <Route index element={<Navigate to="/app/courses" replace />} />
        <Route path="courses" element={<CoursePacks />} />
        <Route path="courses/:id" element={<CourseDetail />} />
      </Route>

      {/* 游戏练习页：全屏，无侧边栏 */}
      <Route path="/game/:courseId/:sentenceId" element={<Game />} />

      {/* 编辑端：课程包与课程编辑 */}
      <Route path="/editor" element={<EditorLayout />}>
        <Route index element={<Navigate to="/editor/packs" replace />} />
        <Route path="packs" element={<EditorPacks />} />
        <Route path="packs/:packId" element={<EditorPacks />} />
        <Route path="editor/:packId/:courseId" element={<CourseEditor />} />
        <Route path="create/:packId" element={<CreateCourse />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
