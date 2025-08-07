import React, { useState, useEffect } from 'react'
import { useTimelineContext } from '../context/TimelineContext.js'
import { Button } from './ui/button.js'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.js'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from './ui/table.js'
import { Trash2, Edit, PlusCircle } from 'lucide-react'
import { useModal } from '../hooks/useModal.js'
import { Modal } from './Modal.js'
import { NewItemForm } from './NewItemForm.js'

function ItemList () {
  const { items, addItem, deleteItem, updateItem } = useTimelineContext()
  const [editingItem, setEditingItem] = useState(null)
  const [nameExistsError, setNameExistsError] = useState(null)
  const [itemToDelete, setItemToDelete] = useState(null)
  const {
    isOpen: isDeleteModalOpen,
    openModal: openDeleteModal,
    closeModal: closeDeleteModal
  } = useModal()
  const {
    isOpen: isEditModalOpen,
    openModal: openEditModal,
    closeModal: closeEditModal
  } = useModal()

  const handleAttemptDelete = (item) => {
    setItemToDelete(item)
    openDeleteModal()
  }

  const handleConfirmDelete = () => {
    if (itemToDelete) {
      deleteItem(itemToDelete.id)
      setItemToDelete(null)
      closeDeleteModal()
    }
  }

  const handleSaveItem = (data) => {
    const isNameExists = items.some(item =>
      item.name === data.name && item.id !== editingItem?.id
    )

    if (isNameExists) {
      setNameExistsError('An item with this name already exists.')
      return
    }

    if (editingItem) {
      updateItem(editingItem.id, {
        name: data.name,
        start: editingItem.start,
        end: editingItem.end
      })
    } else {
      const latestEndDate = items.length > 0
        ? new Date(Math.max(...items.map(item => new Date(item.end))))
        : new Date()

      const startDate = new Date(latestEndDate)
      const endDate = new Date(startDate)
      endDate.setDate(startDate.getDate() + 7)

      addItem({
        id: Date.now(),
        name: data.name,
        start: startDate.toISOString().split('T')[0],
        end: endDate.toISOString().split('T')[0]
      })
    }

    closeEditModal()
    setEditingItem(null)
    setNameExistsError(null)
  }

  const handleOpenEditModal = (item = null) => {
    setEditingItem(item)
    openEditModal()
  }

  useEffect(() => {
    if (!isEditModalOpen) {
      setNameExistsError(null)
      setEditingItem(null)
    }
  }, [isEditModalOpen])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Item Management</CardTitle>
      </CardHeader>
      <CardContent>
        <div className='flex items-center space-x-2 mb-4'>
          <Button onClick={() => handleOpenEditModal()}>
            <PlusCircle className='h-4 w-4 mr-2' />
            Add New Item
          </Button>
        </div>
        <div className='overflow-x-auto'>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className='w-[300px]'>Name</TableHead>
                <TableHead className='min-w-[150px]'>Start Date</TableHead>
                <TableHead className='min-w-[150px]'>End Date</TableHead>
                <TableHead className='min-w-[150px] text-right'>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map(item => (
                <TableRow key={item.id}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{new Date(item.start).toLocaleDateString()}</TableCell>
                  <TableCell>{new Date(item.end).toLocaleDateString()}</TableCell>
                  <TableCell className='text-right'>
                    <div className='flex items-center space-x-2 justify-end'>
                      <Button
                        onClick={() => handleOpenEditModal(item)}
                        size='icon'
                        variant='ghost'
                      >
                        <Edit className='h-4 w-4' />
                      </Button>
                      <Button
                        onClick={() => handleAttemptDelete(item)}
                        size='icon'
                        variant='destructive'
                      >
                        <Trash2 className='h-4 w-4' />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
      <Modal
        isOpen={isEditModalOpen}
        onClose={closeEditModal}
        title={editingItem ? 'Edit Item' : 'Add New Item'}
        content={
          <NewItemForm
            onSave={handleSaveItem}
            onCancel={closeEditModal}
            nameExistsError={nameExistsError}
            initialData={editingItem}
          />
        }
      />
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={closeDeleteModal}
        title='Confirm Deletion'
        content={
          <>
            <p>Are you sure you want to delete the item "{itemToDelete?.name}"?</p>
            <div className='flex justify-end space-x-2 mt-4'>
              <Button variant='outline' onClick={closeDeleteModal}>
                Cancel
              </Button>
              <Button variant='destructive' onClick={handleConfirmDelete}>
                Delete
              </Button>
            </div>
          </>
        }
      />
    </Card>
  )
}

export default ItemList

