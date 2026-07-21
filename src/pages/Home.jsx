import React, { useEffect, useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import CardVideo from '../components/CardVideo';
import Footer from '../components/Footer';
import Button from '../components/Button';
import NewsletterForm from '../components/NewsletterForm';
import CourseModal from '../components/CourseModal';
import CategoryModal from '../components/CategoryModal';
import ConfirmationModal from '../components/ConfirmationModal';
import heroBg from '../assets/Frame 1000003861.jpg';
import bannerCta from '../assets/Banner CTA.jpg';

const Home = () => {
  const initialCourses = [
    {
      id: 1,
      image: require('../assets/Rectangle-card-1.jpg'),
      title: "Big 4 Auditor Financial Analyst",
      description: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
      category: "Bisnis",
      instructor: "Jenna Ortega",
      role: "Senior Accountant",
      company: "Gojek",
      rating: 3.5,
      reviewCount: 86,
      price: "Rp 300K",
      avatar: require('../assets/avatar-card-1.png')
    },
    {
      id: 2,
      image: require('../assets/Rectangle-card-2.jpg'),
      title: "Big 4 Auditor Financial Analyst",
      description: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
      category: "Pemasaran",
      instructor: "Jenna Ortega",
      role: "Senior Accountant",
      company: "Gojek",
      rating: 3.5,
      reviewCount: 86,
      price: "Rp 300K",
      avatar: require('../assets/avatar-card-2.png')
    },
    {
      id: 3,
      image: require('../assets/Rectangle-card-3.jpg'),
      title: "Big 4 Auditor Financial Analyst",
      description: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
      category: "Desain",
      instructor: "Jenna Ortega",
      role: "Senior Accountant",
      company: "Gojek",
      rating: 3.5,
      reviewCount: 86,
      price: "Rp 300K",
      avatar: require('../assets/avatar-card-3.png')
    },
    {
      id: 4,
      image: require('../assets/Rectangle-card-4.jpg'),
      title: "Big 4 Auditor Financial Analyst",
      description: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
      category: "Pengembangan Diri",
      instructor: "Jenna Ortega",
      role: "Senior Accountant",
      company: "Gojek",
      rating: 3.5,
      reviewCount: 86,
      price: "Rp 300K",
      avatar: require('../assets/avatar-card-4.png')
    },
    {
      id: 5,
      image: require('../assets/Rectangle-card-5.jpg'),
      title: "Big 4 Auditor Financial Analyst",
      description: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
      category: "Bisnis",
      instructor: "Jenna Ortega",
      role: "Senior Accountant",
      company: "Gojek",
      rating: 3.5,
      reviewCount: 86,
      price: "Rp 300K",
      avatar: require('../assets/avatar-card-5.png')
    },
    {
      id: 6,
      image: require('../assets/Rectangle-card-6.jpg'),
      title: "Big 4 Auditor Financial Analyst",
      description: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
      category: "Pemasaran",
      instructor: "Jenna Ortega",
      role: "Senior Accountant",
      company: "Gojek",
      rating: 3.5,
      reviewCount: 86,
      price: "Rp 300K",
      avatar: require('../assets/avatar-card-6.png')
    },
    {
      id: 7,
      image: require('../assets/Rectangle-card-7.jpg'),
      title: "Big 4 Auditor Financial Analyst",
      description: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
      category: "Desain",
      instructor: "Jenna Ortega",
      role: "Senior Accountant",
      company: "Gojek",
      rating: 3.5,
      reviewCount: 86,
      price: "Rp 300K",
      avatar: require('../assets/avatar-card-7.png')
    },
    {
      id: 8,
      image: require('../assets/Rectangle-card-8.jpg'),
      title: "Big 4 Auditor Financial Analyst",
      description: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
      category: "Pengembangan Diri",
      instructor: "Jenna Ortega",
      role: "Senior Accountant",
      company: "Gojek",
      rating: 3.5,
      reviewCount: 86,
      price: "Rp 300K",
      avatar: require('../assets/avatar-card-8.png')
    },
    {
      id: 9,
      image: require('../assets/Rectangle-card-9.jpg'),
      title: "Big 4 Auditor Financial Analyst",
      description: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan kurikulum terbaik",
      category: "Bisnis",
      instructor: "Jenna Ortega",
      role: "Senior Accountant",
      company: "Gojek",
      rating: 3.5,
      reviewCount: 86,
      price: "Rp 300K",
      avatar: require('../assets/avatar-card-9.png')
    }
  ];

  const initialCategories = [
    { id: 1, name: "Semua Kelas" },
    { id: 2, name: "Pemasaran" },
    { id: 3, name: "Desain" },
    { id: 4, name: "Pengembangan Diri" },
    { id: 5, name: "Bisnis" },
  ];

  const [courses, setCourses] = useState(() => {
    const savedCourses = localStorage.getItem('courses');
    return savedCourses ? JSON.parse(savedCourses) : initialCourses;
  });
  const [categories, setCategories] = useState(() => {
    const savedCategories = localStorage.getItem('categories');
    return savedCategories ? JSON.parse(savedCategories) : initialCategories;
  });
  const [selectedCategory, setSelectedCategory] = useState("Semua Kelas");
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const courseToDelete = useRef(null);
  const categoryToDelete = useRef(null);
  const [deleteType, setDeleteType] = useState(null); // 'course' or 'category'

  useEffect(() => {
    document.title = 'Beranda videobelajar';
  }, []);

  useEffect(() => {
    localStorage.setItem('courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('categories', JSON.stringify(categories));
  }, [categories]);

  const handleAddCourse = (newCourse) => {
    setCourses(prevCourses => [{ ...newCourse, id: prevCourses.length ? Math.max(...prevCourses.map(c => c.id)) + 1 : 1 }, ...prevCourses]);
  };

  const handleUpdateCourse = (updatedCourse) => {
    setCourses(prevCourses => prevCourses.map(course => (course.id === updatedCourse.id ? updatedCourse : course)));
  };

  const handleDeleteCourse = (id) => {
    setCourses(prevCourses => prevCourses.filter(course => course.id !== id));
    setShowConfirmModal(false);
    setSelectedCategory("Semua Kelas");
    console.log("Category deleted, selectedCategory set to:", "Semua Kelas");
  };

  const handleAddCategory = (newCategory) => {
    setCategories(prevCategories => [...prevCategories, { ...newCategory, id: prevCategories.length ? Math.max(...prevCategories.map(c => c.id)) + 1 : 1 }]);
  };

  const handleUpdateCategory = (updatedCategory) => {
    setCategories(prevCategories => prevCategories.map(cat => (cat.id === updatedCategory.id ? updatedCategory : cat)));
    // Also update courses that belong to this category
    setCourses(prevCourses => prevCourses.map(course => 
      course.category === editingCategory.name ? { ...course, category: updatedCategory.name } : course
    ));
  };

  const handleDeleteCategory = (id) => {
    const categoryNameToDelete = categories.find(cat => cat.id === id).name;
    setCategories(prevCategories => prevCategories.filter(cat => cat.id !== id));
    setCourses(prevCourses => prevCourses.map(course => 
      course.category === categoryNameToDelete ? { ...course, category: "Semua Kelas" } : course
    ));
    if (selectedCategory === categoryNameToDelete) {
      setSelectedCategory("Semua Kelas");
    }
    setShowConfirmModal(false);
  };

  const filteredCourses = selectedCategory === "Semua Kelas"
    ? courses
    : courses.filter(course => course.category === selectedCategory);

  return (
    <main className="w-full min-h-screen bg-[#FFFDF3]">
      <Navbar />

      <div className="flex flex-col gap-6 px-5 py-7 lg:px-32 lg:py-16 lg:gap-9">
        {/* Hero Section */}
        <section className="w-full min-h-[400px] rounded-[10px] relative overflow-hidden">
          <img 
            src={heroBg} 
            alt="Hero Background" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80" />
          <div className="w-full flex flex-col items-center justify-center gap-6 relative z-10 px-[20px] sm:px-[40px] md:px-[60px] lg:px-[140px] lg:text-center py-8 lg:justify-start lg:pt-16 lg:pb-8">
            <div className="flex flex-col gap-3 max-w-[280px] lg:max-w-[920px]">
              <h1 className="font-poppins font-bold text-[24px] leading-[110%] text-white text-center lg:text-[clamp(24px,4vw,48px)]">
                Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!
              </h1>
              <p className="font-dm-sans font-medium text-[14px] leading-[140%] tracking-[0.2px] text-white text-center lg:text-[16px]">
                Temukan ilmu baru yang menarik dan mendalam melalui koleksi video pembelajaran berkualitas tinggi. Tidak hanya itu, Anda juga dapat berpartisipasi dalam latihan interaktif yang akan meningkatkan pemahaman Anda.
              </p>
              <Button className="w-full max-w-[280px] lg:w-auto lg:min-w-fit lg:px-8 mx-auto mt-5 lg:mt-4">
                 Temukan Video Course untuk dipelajari!
               </Button>
            </div>
          </div>
        </section>

        {/* Card Section */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <h2 className="font-poppins font-semibold text-[24px] leading-[110%] text-text-primary lg:text-[32px]">
              Koleksi Video Pembelajaran Unggulan
            </h2>
            <p className="font-dm-sans font-medium text-[14px] leading-[140%] tracking-[0.2px] text-text-secondary lg:text-[16px]">
              Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!
            </p>
          </div>

          {/* Add Course and Category Buttons */}
          <div className="flex gap-4 mt-4">
            <Button onClick={() => { setEditingCourse(null); setShowCourseModal(true); }} className="bg-green-500 text-white px-4 py-2 rounded-md">Tambah Course</Button>
            <Button onClick={() => { setEditingCategory(null); setShowCategoryModal(true); }} className="bg-purple-500 text-white px-4 py-2 rounded-md">Tambah Kategori</Button>
          </div>

          {/* Tabs */}
          <div className="flex gap-0 overflow-x-auto lg:flex-row lg:gap-10 lg:overflow-x-visible">
            {categories.map((category) => (
              <div 
                key={category.id} 
                className="flex flex-col items-center gap-1.5 pt-3 pr-9 pb-3 whitespace-nowrap lg:pr-0 cursor-pointer group"
              >
                <span 
                  className={`font-dm-sans font-medium text-[14px] leading-[140%] tracking-[0.2px] ${selectedCategory === category.name ? 'text-[#F64920]' : 'text-text-secondary'} lg:text-[16px]`}
                  onClick={() => setSelectedCategory(category.name)}
                >
                  {category.name}
                </span>
                <div className={`w-[52px] h-[6px] rounded-[10px] bg-[#F64920] ${selectedCategory === category.name ? 'opacity-100' : 'opacity-0'}`} />
                {category.name !== "Semua Kelas" && (
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button 
                      onClick={() => { setEditingCategory(category); setShowCategoryModal(true); }}
                      className="text-blue-500 text-xs"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => { categoryToDelete.current = category.id; setDeleteType('category'); setShowConfirmModal(true); }}
                      className="text-red-500 text-xs"
                    >
                      Hapus
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="flex flex-col gap-5 lg:grid lg:grid-cols-3 lg:gap-6">
            {filteredCourses.map((course) => (
              <CardVideo
                key={course.id}
                id={course.id}
                image={course.image}
                title={course.title}
                description={course.description}
                instructor={course.instructor}
                role={course.role}
                company={course.company}
                rating={course.rating}
                reviewCount={course.reviewCount}
                price={course.price}
                avatar={course.avatar}
                category={course.category}
                onEdit={() => { setEditingCourse(course); setShowCourseModal(true); }}
                onDelete={() => { courseToDelete.current = course.id; setDeleteType('course'); setShowConfirmModal(true); }}
              />
            ))}
          </div>
        </section>

        {/* Banner CTA */}
        <NewsletterForm bgImage={bannerCta} />
      </div>

      <Footer />

      {/* Modals */}
      <CourseModal
        key={editingCourse ? editingCourse.id : 'new-course'}
        show={showCourseModal}
        onClose={() => { setShowCourseModal(false); setEditingCourse(null); console.log("CourseModal onClose: editingCourse set to null"); }}
        onSave={editingCourse ? handleUpdateCourse : handleAddCourse}
        course={editingCourse}
        categories={categories}
      />

      <CategoryModal
        key={editingCategory ? editingCategory.id : 'new-category'}
        show={showCategoryModal}
        onClose={() => { setShowCategoryModal(false); setEditingCategory(null); console.log("CategoryModal onClose: editingCategory set to null"); }}
        onSave={editingCategory ? handleUpdateCategory : handleAddCategory}
        category={editingCategory}
      />

      <ConfirmationModal
        show={showConfirmModal}
        onClose={() => {
          setShowConfirmModal(false);
          setDeleteType(null); // Reset deleteType
          courseToDelete.current = null; // Reset courseToDelete
          categoryToDelete.current = null; // Reset categoryToDelete
        }}
        onConfirm={() => {
          if (deleteType === 'course' && courseToDelete.current) {
            handleDeleteCourse(courseToDelete.current);
            courseToDelete.current = null;
          } else if (deleteType === 'category' && categoryToDelete.current) {
            handleDeleteCategory(categoryToDelete.current);
            categoryToDelete.current = null;
          }
          setDeleteType(null); // Reset deleteType after confirmation
          setShowConfirmModal(false); // Close modal after action
        }}
        message={deleteType === 'course' ? "Apakah Anda yakin ingin menghapus course ini?" : "Apakah Anda yakin ingin menghapus kategori ini? Course yang terkait akan dipindahkan ke \"Semua Kelas\"."}
      />
    </main>
  );
};

export default Home;
