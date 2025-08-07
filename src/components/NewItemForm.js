import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Input } from './ui/input'
import { Button } from './ui/button'

const newItemSchema = z.object({
  name: z.string().min(1, 'Name is required')
})

export function NewItemForm ({ onSave, onCancel, nameExistsError, initialData }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(newItemSchema),
    defaultValues: {
      name: initialData?.name || ''
    }
  })

  useEffect(() => {
    if (initialData) {
      reset({ name: initialData.name })
    } else {
      reset({ name: '' })
    }
  }, [initialData, reset])

  const handleSave = (data) => {
    onSave({
      name: data.name
    })
  }

  return (
    <form onSubmit={handleSubmit(handleSave)} className='space-y-4'>
      <div>
        <Input
          {...register('name')}
          placeholder='New Item Name'
        />
        {errors.name && <p className='text-red-500 text-xs mt-1'>{errors.name.message}</p>}
        {nameExistsError && <p className='text-red-500 text-xs mt-1'>{nameExistsError}</p>}
      </div>
      <div className='flex justify-end space-x-2'>
        <Button type='button' variant='outline' onClick={onCancel}>
          Cancel
        </Button>
        <Button type='submit'>
          Save Item
        </Button>
      </div>
    </form>
  )
}

