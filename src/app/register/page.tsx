'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useState } from 'react'
import { api } from '@/lib/axios'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'

const patientSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  photo_url: z.string().optional(),
})

const doctorSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  specialization: z.string().min(2),
  photo_url: z.string().optional(),
})

type PatientFormData = z.infer<typeof patientSchema>
type DoctorFormData = z.infer<typeof doctorSchema>

export default function RegisterPage() {
  const [tab, setTab] = useState<'PATIENT' | 'DOCTOR'>('PATIENT')
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const patientForm = useForm<PatientFormData>({
    resolver: zodResolver(patientSchema)
  })
  const doctorForm = useForm<DoctorFormData>({
    resolver: zodResolver(doctorSchema)
  })

  const onSubmitPatient = async (data: PatientFormData) => {
    try {
      setLoading(true)
      await api.post('/auth/register/patient', data)
      toast.success('Patient registered successfully')
      router.push('/login')
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const onSubmitDoctor = async (data: DoctorFormData) => {
    try {
      setLoading(true)
      await api.post('/auth/register/doctor', data)
      toast.success('Doctor registered successfully')
      router.push('/login')
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded shadow">
      <div className="flex mb-6 border-b">
        <button
          className={`flex-1 py-2 font-medium ${tab==='PATIENT' ? 'border-b-2 border-blue-600' : ''}`}
          onClick={() => setTab('PATIENT')}
        >
          Patient
        </button>
        <button
          className={`flex-1 py-2 font-medium ${tab==='DOCTOR' ? 'border-b-2 border-blue-600' : ''}`}
          onClick={() => setTab('DOCTOR')}
        >
          Doctor
        </button>
      </div>

      {tab === 'PATIENT' && (
        <form onSubmit={patientForm.handleSubmit(onSubmitPatient)} className="space-y-4">
          <input type="text" placeholder="Name" {...patientForm.register('name')} className="input w-full" />
          {patientForm.formState.errors.name && <p className="text-red-500 text-sm">{patientForm.formState.errors.name.message}</p>}

          <input type="email" placeholder="Email" {...patientForm.register('email')} className="input w-full" />
          {patientForm.formState.errors.email && <p className="text-red-500 text-sm">{patientForm.formState.errors.email.message}</p>}

          <input type="password" placeholder="Password" {...patientForm.register('password')} className="input w-full" />
          {patientForm.formState.errors.password && <p className="text-red-500 text-sm">{patientForm.formState.errors.password.message}</p>}

          <input type="text" placeholder="Photo URL (optional)" {...patientForm.register('photo_url')} className="input w-full" />

          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
      )}

      {tab === 'DOCTOR' && (
        <form onSubmit={doctorForm.handleSubmit(onSubmitDoctor)} className="space-y-4">
          <input type="text" placeholder="Name" {...doctorForm.register('name')} className="input w-full" />
          {doctorForm.formState.errors.name && <p className="text-red-500 text-sm">{doctorForm.formState.errors.name.message}</p>}

          <input type="email" placeholder="Email" {...doctorForm.register('email')} className="input w-full" />
          {doctorForm.formState.errors.email && <p className="text-red-500 text-sm">{doctorForm.formState.errors.email.message}</p>}

          <input type="password" placeholder="Password" {...doctorForm.register('password')} className="input w-full" />
          {doctorForm.formState.errors.password && <p className="text-red-500 text-sm">{doctorForm.formState.errors.password.message}</p>}

          <input type="text" placeholder="Specialization" {...doctorForm.register('specialization')} className="input w-full" />
          {doctorForm.formState.errors.specialization && <p className="text-red-500 text-sm">{doctorForm.formState.errors.specialization.message}</p>}

          <input type="text" placeholder="Photo URL (optional)" {...doctorForm.register('photo_url')} className="input w-full" />

          <button type="submit" className="btn btn-primary w-full" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
      )}
    </div>
  )
}
