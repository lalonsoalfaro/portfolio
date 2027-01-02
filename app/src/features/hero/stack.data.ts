// Brand assets from xunit/xunit.net, mockito/mockito.github.io and testcontainers/.github.
import xunit from './logos/xunit.svg'
import mockito from './logos/mockito.png'
import testcontainers from './logos/testcontainers.svg'

export type Technology = { name: string } & (
  | { icon: string }
  | { image: string }
)

type StackCategory = {
  title: string
  items: Technology[]
}

export const stackCategories: StackCategory[] = [
  {
    title: 'Frontend',
    items: [
      { name: 'JavaScript', icon: 'javascript-plain' },
      { name: 'TypeScript', icon: 'typescript-plain' },
      { name: 'React', icon: 'react-original' },
      { name: 'HTML5', icon: 'html5-plain' },
      { name: 'CSS3', icon: 'css3-plain' },
      { name: 'Tailwind CSS', icon: 'tailwindcss-original' },
    ],
  },
  {
    title: 'Backend y Lenguajes',
    items: [
      { name: 'C#', icon: 'csharp-plain' },
      { name: '.NET (ASP.NET Core)', icon: 'dotnetcore-plain' },
      { name: 'Java', icon: 'java-plain' },
      { name: 'Spring Boot', icon: 'spring-original' },
      { name: 'Node.js', icon: 'nodejs-plain' },
      { name: 'C++', icon: 'cplusplus-plain' },
    ],
  },
  {
    title: 'Bases de Datos',
    items: [
      { name: 'SQL Server', icon: 'microsoftsqlserver-plain' },
      { name: 'MySQL', icon: 'mysql-original' },
      { name: 'MongoDB', icon: 'mongodb-plain' },
    ],
  },
]

export const qaCategory: StackCategory = {
  title: 'QA y Herramientas',
  items: [
    { name: 'Playwright', icon: 'playwright-plain' },
    { name: 'Vitest', icon: 'vitest-plain' },
    { name: 'JUnit', icon: 'junit-plain' },
    { name: 'xUnit', image: xunit },
    { name: 'Mockito', image: mockito },
    { name: 'Testcontainers', image: testcontainers },
    { name: 'k6', icon: 'k6-original' },
    { name: 'SonarQube', icon: 'sonarqube-original' },
    { name: 'Postman', icon: 'postman-plain' },
    { name: 'Git', icon: 'git-plain' },
    { name: 'GitHub', icon: 'github-original' },
    { name: 'Azure DevOps', icon: 'azuredevops-plain' },
    { name: 'Docker', icon: 'docker-plain' },
  ],
}
