import java.io.File;

public class Audio{
    private String name;
    private String file_dir;
    private File file;
    
    public Audio(String name, String dir)
    {
        this.name = name;
        file_dir = dir;
    }
    
    public Audio(String name){
        this.name = name;
    }
    
    public Audio(File file){
        this.name = file.getName();
        this.file = file;
    }
    
    public void Play()
    {
        System.out.println("\tPlaying: " + name);
    }
    
    public String toString() {
        if (file != null){
            System.out.print("Added " + file + " to playlist");
            return "";
        }
        else{
            return "Added " + this.name + " to playlist";
        }
    }
}
