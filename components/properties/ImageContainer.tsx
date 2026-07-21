import ImageCarousel from '@/components/card/ImageCarousel';

function ImageContainer({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  return (
    <section className='mt-8 rounded-xl overflow-hidden'>
      <ImageCarousel
        images={images}
        alt={name}
        height='h-[300px] md:h-[500px]'
      />
    </section>
  );
}
export default ImageContainer;
