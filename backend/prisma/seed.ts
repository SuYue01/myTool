import 'dotenv/config'
import dayjs from 'dayjs'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const demoEmail = process.env.DEMO_USER_EMAIL ?? 'demo@example.com'
  const demoPassword = process.env.DEMO_USER_PASSWORD ?? '123456'
  const passwordHash = await bcrypt.hash(demoPassword, 10)

  const user = await prisma.user.upsert({
    where: { email: demoEmail },
    update: {
      passwordHash,
      displayName: '演示账号',
    },
    create: {
      email: demoEmail,
      passwordHash,
      displayName: '演示账号',
    },
  })

  await prisma.jobRecord.deleteMany({
    where: { userId: user.id },
  })

  const now = dayjs()

  await prisma.jobRecord.createMany({
    data: [
      {
        userId: user.id,
        companyName: '字节跳动',
        recruitType: '实习',
        position: '前端开发实习生',
        applyDate: now.subtract(6, 'day').format('YYYY-MM-DD'),
        assessmentDate: now.subtract(4, 'day').format('YYYY-MM-DD'),
        writtenTestDate: '',
        firstInterviewDate: now.add(1, 'day').format('YYYY-MM-DD'),
        secondInterviewDate: '',
        thirdInterviewDate: '',
        hrInterviewDate: '',
        resultDate: '',
        status: '一面中',
        referralName: '学长内推',
        applyLink: 'https://jobs.bytedance.com',
        deadlineDate: now.add(9, 'day').format('YYYY-MM-DD'),
        nextFollowUpDate: now.add(2, 'day').format('YYYY-MM-DD'),
        notes: '一面重点准备组件封装、性能优化和项目亮点表达。',
        createdAt: now.subtract(6, 'day').toDate(),
        updatedAt: now.subtract(1, 'day').toDate(),
      },
      {
        userId: user.id,
        companyName: '腾讯',
        recruitType: '秋招',
        position: '前端开发工程师',
        applyDate: now.subtract(14, 'day').format('YYYY-MM-DD'),
        assessmentDate: '',
        writtenTestDate: now.subtract(8, 'day').format('YYYY-MM-DD'),
        firstInterviewDate: now.subtract(3, 'day').format('YYYY-MM-DD'),
        secondInterviewDate: now.add(3, 'day').format('YYYY-MM-DD'),
        thirdInterviewDate: '',
        hrInterviewDate: '',
        resultDate: '',
        status: '二面中',
        referralName: '官网投递',
        applyLink: 'https://careers.tencent.com',
        deadlineDate: now.add(5, 'day').format('YYYY-MM-DD'),
        nextFollowUpDate: now.format('YYYY-MM-DD'),
        notes: '二面前补一遍浏览器渲染流程和工程化方案。',
        createdAt: now.subtract(14, 'day').toDate(),
        updatedAt: now.toDate(),
      },
      {
        userId: user.id,
        companyName: '小红书',
        recruitType: '春招',
        position: 'Web 前端工程师',
        applyDate: now.subtract(20, 'day').format('YYYY-MM-DD'),
        assessmentDate: now.subtract(18, 'day').format('YYYY-MM-DD'),
        writtenTestDate: now.subtract(15, 'day').format('YYYY-MM-DD'),
        firstInterviewDate: now.subtract(10, 'day').format('YYYY-MM-DD'),
        secondInterviewDate: now.subtract(7, 'day').format('YYYY-MM-DD'),
        thirdInterviewDate: '',
        hrInterviewDate: now.subtract(2, 'day').format('YYYY-MM-DD'),
        resultDate: now.subtract(1, 'day').format('YYYY-MM-DD'),
        status: '已OC',
        referralName: '内推码',
        applyLink: 'https://job.xiaohongshu.com',
        deadlineDate: '',
        nextFollowUpDate: '',
        notes: '已进入 offer 沟通阶段，可继续比较其他机会。',
        createdAt: now.subtract(20, 'day').toDate(),
        updatedAt: now.subtract(1, 'day').toDate(),
      },
      {
        userId: user.id,
        companyName: '美团',
        recruitType: '实习',
        position: '前端研发实习生',
        applyDate: now.subtract(12, 'day').format('YYYY-MM-DD'),
        assessmentDate: '',
        writtenTestDate: '',
        firstInterviewDate: '',
        secondInterviewDate: '',
        thirdInterviewDate: '',
        hrInterviewDate: '',
        resultDate: '',
        status: '已投递',
        referralName: 'BOSS 直聘',
        applyLink: 'https://zhaopin.meituan.com',
        deadlineDate: now.add(2, 'day').format('YYYY-MM-DD'),
        nextFollowUpDate: now.subtract(1, 'day').format('YYYY-MM-DD'),
        notes: '这条需要尽快跟进，岗位截止时间很近。',
        createdAt: now.subtract(12, 'day').toDate(),
        updatedAt: now.subtract(2, 'day').toDate(),
      },
    ],
  })

  await prisma.reminderRead.deleteMany({
    where: { userId: user.id },
  })

  console.log(`Seed complete. Demo account: ${demoEmail} / ${demoPassword}`)
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

