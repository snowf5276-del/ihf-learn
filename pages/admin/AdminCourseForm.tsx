
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm, useFieldArray, UseFormSetValue } from 'react-hook-form';
import type { Course, Lesson } from '../../types';
import { getCourseById, createCourse, updateCourse } from '../../services/api';
import { MOCK_LESSONS } from '../../constants';
import { ArrowUpTrayIcon } from '../../components/icons/Icons';

type CourseFormData = Omit<Course, 'id' | 'rating' | 'studentCount'>;

interface LessonVideoUploaderProps {
    index: number;
    setValue: UseFormSetValue<CourseFormData>;
    videoUrl: string | undefined;
}

const LessonVideoUploader: React.FC<LessonVideoUploaderProps> = ({ index, setValue, videoUrl }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [fileName, setFileName] = useState('');

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            setFileName(file.name);
            console.log("Simulating upload for:", file.name);
            // In a real app, you'd upload the file here and get a URL back.
            // For this simulation, we'll just set a mock URL and show a delay.
            setTimeout(() => {
                setValue(`curriculum.${index}.videoUrl`, 'https://www.w3schools.com/html/mov_bbb.mp4', { shouldValidate: true, shouldDirty: true });
            }, 1000);
        }
    };

    return (
        <div className="flex items-center gap-2 col-span-2 md:col-span-1">
             <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="video/mp4,video/x-m4v,video/*"
                className="hidden"
            />
            <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-shrink-0 bg-indigo-600 text-white font-semibold py-2 px-3 rounded-md text-sm hover:bg-indigo-700 transition duration-300 flex items-center"
            >
                <ArrowUpTrayIcon className="h-4 w-4 mr-2" />
                {videoUrl ? 'Change Video' : 'Upload Video'}
            </button>
            <div className="flex-grow p-2 text-sm text-gray-500 dark:text-gray-400 truncate">
                {videoUrl ? (
                    <a href={videoUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:underline">
                        {fileName || 'View Uploaded Video'}
                    </a>
                ) : (
                    'No video uploaded.'
                )}
            </div>
        </div>
    );
};


const AdminCourseForm: React.FC = () => {
    const { courseId } = useParams<{ courseId: string }>();
    const navigate = useNavigate();
    const isEditing = Boolean(courseId);
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, control, reset, setValue, watch, formState: { errors } } = useForm<CourseFormData>({
        defaultValues: {
            title: '',
            description: '',
            instructor: '',
            category: '',
            price: 0,
            imageUrl: '',
            previewVideoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
            curriculum: []
        }
    });
    
    const { fields, append, remove } = useFieldArray({
        control,
        name: "curriculum"
    });

    const curriculumValues = watch('curriculum');

    useEffect(() => {
        if (isEditing) {
            const fetchCourse = async () => {
                setLoading(true);
                try {
                    const course = await getCourseById(courseId!);
                    if (course) {
                        reset(course);
                    }
                } catch (error) {
                    console.error("Failed to fetch course data:", error);
                } finally {
                    setLoading(false);
                }
            };
            fetchCourse();
        } else {
             // Add one default lesson for new courses
            append({ id: `l${Date.now()}`, title: 'New Lesson', duration: 10, videoUrl: '' });
        }
    }, [courseId, isEditing, reset, append]);
    
    const onSubmit = async (data: CourseFormData) => {
        setLoading(true);
        const courseData = {
            ...data,
            price: Number(data.price),
            rating: isEditing ? 4.5 : 0, // Mock rating
            studentCount: isEditing ? 100 : 0, // Mock student count
        };
        try {
            if (isEditing) {
                await updateCourse(courseId!, courseData);
            } else {
                await createCourse(courseData);
            }
            navigate('/admin/courses');
        } catch (error) {
            console.error("Failed to save course:", error);
            alert("Failed to save course. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="text-gray-800 dark:text-gray-200">
            <h1 className="text-3xl font-bold mb-6">{isEditing ? 'Edit Course' : 'Create New Course'}</h1>
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-gray-700 p-8 rounded-lg shadow-md space-y-6">
                {/* Basic Info */}
                <div>
                    <label htmlFor="title" className="block text-sm font-medium">Title</label>
                    <input id="title" {...register("title", { required: "Title is required" })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-800 dark:border-gray-600" />
                    {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                </div>
                
                <div>
                    <label htmlFor="description" className="block text-sm font-medium">Description</label>
                    <textarea id="description" {...register("description", { required: "Description is required" })} rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-800 dark:border-gray-600" />
                    {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="instructor" className="block text-sm font-medium">Instructor</label>
                        <input id="instructor" {...register("instructor", { required: "Instructor is required" })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-800 dark:border-gray-600" />
                         {errors.instructor && <p className="text-red-500 text-xs mt-1">{errors.instructor.message}</p>}
                    </div>
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium">Category</label>
                        <input id="category" {...register("category", { required: "Category is required" })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-800 dark:border-gray-600" />
                         {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium">Price</label>
                        <input id="price" type="number" step="0.01" {...register("price", { required: "Price is required", valueAsNumber: true })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-800 dark:border-gray-600" />
                         {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
                    </div>
                     <div>
                        <label htmlFor="imageUrl" className="block text-sm font-medium">Image URL</label>
                        <input id="imageUrl" {...register("imageUrl", { required: "Image URL is required" })} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-800 dark:border-gray-600" />
                         {errors.imageUrl && <p className="text-red-500 text-xs mt-1">{errors.imageUrl.message}</p>}
                    </div>
                </div>

                {/* Curriculum */}
                <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                    <h3 className="text-lg font-medium leading-6">Curriculum</h3>
                    <div className="mt-4 space-y-4">
                        {fields.map((item, index) => (
                            <div key={item.id} className="p-4 border dark:border-gray-600 rounded-md">
                                <div className="flex justify-between items-start mb-4">
                                    <h4 className="font-semibold">Lesson {index + 1}</h4>
                                    <button type="button" onClick={() => remove(index)} className="text-red-500 hover:text-red-700 text-sm font-medium">Remove</button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs">Title</label>
                                        <input {...register(`curriculum.${index}.title` as const, { required: true })} placeholder="Lesson Title" className="block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-800 dark:border-gray-600" />
                                    </div>
                                    <div>
                                        <label className="text-xs">Duration (min)</label>
                                        <input type="number" {...register(`curriculum.${index}.duration` as const, { required: true, valueAsNumber: true })} placeholder="e.g., 15" className="block w-full rounded-md border-gray-300 shadow-sm dark:bg-gray-800 dark:border-gray-600" />
                                    </div>
                                    <LessonVideoUploader index={index} setValue={setValue} videoUrl={curriculumValues?.[index]?.videoUrl} />
                                     {errors.curriculum?.[index]?.videoUrl && <p className="text-red-500 text-xs mt-1 col-span-full">Video is required for each lesson.</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                     <button type="button" onClick={() => append({ id: `l${Date.now()}`, title: '', duration: 0, videoUrl: '' })} className="mt-4 text-sm font-medium text-indigo-600 hover:text-indigo-500">
                        + Add Lesson
                    </button>
                </div>
                
                <div className="flex justify-end gap-4 pt-4">
                    <button type="button" onClick={() => navigate('/admin/courses')} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-md hover:bg-gray-300">Cancel</button>
                    <button type="submit" disabled={loading} className="bg-indigo-600 text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-700 disabled:opacity-50">
                        {loading ? 'Saving...' : 'Save Course'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AdminCourseForm;
